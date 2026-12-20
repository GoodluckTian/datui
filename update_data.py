#!/usr/bin/env python3
"""Collect public brand statistics; keep reports and cumulative data separate."""
import argparse
import copy
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA_FILE = ROOT / 'data.js'
API = 'https://api.xfb315.com/brand/getBrandStatistics'


def load_data(path=DATA_FILE):
    text = Path(path).read_text(encoding='utf-8').strip()
    prefix = 'const SITE_DATA = '
    if not text.startswith(prefix) or not text.endswith(';'):
        raise ValueError('Expected one SITE_DATA JSON assignment')
    return json.loads(text[len(prefix):-1])


def save_data(data, path=DATA_FILE):
    path = Path(path)
    temporary = path.with_suffix('.tmp')
    temporary.write_text('const SITE_DATA = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
    temporary.replace(path)


def count(value):
    if type(value) is int and 0 <= value <= 1_000_000_000:
        return value
    if isinstance(value, str) and value.isdigit() and len(value) <= 10:
        return count(int(value))
    raise ValueError('Invalid source count')


def parse_statistics(payload):
    if payload.get('code') != 200 or not isinstance(payload.get('data'), dict):
        raise ValueError('Source did not return statistics')
    raw = payload['data']
    total, completed, replies = (count(raw[k]) for k in ('total', 'end', 'reply_count'))
    if completed > total or replies > total:
        raise ValueError('Source counts are inconsistent')
    return {'complaints': total, 'completedCount': completed, 'replyCount': replies}


def fetch_statistics(platform):
    brand_id = count(platform['brandId'])
    url = f'{API}?brand_id={brand_id}&type=all'
    response = subprocess.run([
        'curl', '--fail', '--silent', '--show-error', '--location',
        '--connect-timeout', '8', '--max-time', '20', '--retry', '1',
        '--retry-delay', '1', '--url', url
    ], capture_output=True, text=True, check=True)
    payload = json.loads(response.stdout)
    # Preserve only public aggregate fields, never complaint text or personal data.
    parsed = parse_statistics(payload)
    raw = {k: payload['data'].get(k) for k in ('total', 'end', 'reply_count', 'solve', 'solve_rate', 'end_rate')}
    return {'values': parsed, 'raw': raw, 'url': url}


def collect(data, fetcher=fetch_statistics, now=None):
    now = now or datetime.now(timezone.utc).isoformat(timespec='seconds')
    updated = copy.deepcopy(data)
    updated['lastAttemptAt'] = now
    updated.setdefault('collection', {})

    def attempt(platform):
        try:
            result = fetcher(platform)
            # Validate again even if a custom adapter returns the result.
            parsed = parse_statistics({'code': 200, 'data': result['raw']})
            if parsed != result['values']:
                raise ValueError('Parsed source values do not match raw evidence')
            return platform['id'], result, None
        except (ValueError, KeyError, TypeError, OSError, subprocess.SubprocessError) as error:
            return platform['id'], None, type(error).__name__

    with ThreadPoolExecutor(max_workers=3) as pool:
        results = {pid: (result, error) for pid, result, error in pool.map(attempt, updated['platforms'])}
    successful = []
    for platform in updated['platforms']:
        pid = platform['id']
        result, error = results[pid]
        previous = updated['collection'].get(pid, {})
        if result is not None:
            platform.update(result['values'], observedAt=now, status='observed')
            updated['collection'][pid] = {
                'status': 'success', 'lastAttemptAt': now, 'lastSuccessAt': now,
                'url': result['url'], 'response': result['raw']
            }
            successful.append({'id': pid, 'complaints': platform['complaints'], 'observedAt': now})
        else:
            platform['status'] = 'stale' if platform.get('observedAt') else 'unavailable'
            updated['collection'][pid] = {
                **previous, 'status': 'failed', 'lastAttemptAt': now, 'error': error,
                'lastSuccessAt': previous.get('lastSuccessAt')
            }
    if successful:
        updated['lastSuccessfulFetchAt'] = now
        snapshot = {'date': now[:10], 'sourceId': 'xfb-live', 'status': 'observed', 'fetchedAt': now, 'platforms': successful}
        # A later partial run must not erase successful observations from earlier today.
        history = updated.setdefault('history', [])
        existing = next((h for h in history if h['date'] == snapshot['date'] and h['sourceId'] == 'xfb-live'), None)
        if existing is not None:
            combined = {p['id']: p for p in existing['platforms']}
            combined.update({p['id']: p for p in successful})
            existing.update(snapshot, platforms=list(combined.values()))
        else:
            history.append(snapshot)
        updated['history'] = sorted(history, key=lambda h: h['date'])[-365:]
    return updated


def evidence(data):
    return {'lastAttemptAt': data['lastAttemptAt'], 'lastSuccessfulFetchAt': data['lastSuccessfulFetchAt'],
            'note': 'Source cumulative brand statistics; completed and replied are not confirmed refunds.',
            'brands': data['collection']}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dry-run', action='store_true')
    args = parser.parse_args()
    data = collect(load_data())
    for platform in data['platforms']:
        print(f"{platform['name']}: {platform['status']}, complaints={platform['complaints']}, observedAt={platform['observedAt']}")
    if not args.dry_run:
        directory = ROOT / 'snapshots'
        directory.mkdir(exist_ok=True)
        temp = directory / 'latest.tmp'
        temp.write_text(json.dumps(evidence(data), ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        temp.replace(directory / 'latest.json')
        save_data(data)
    if not any(p['status'] == 'observed' for p in data['platforms']):
        raise SystemExit('All sources failed; previous values and observation times preserved.')


if __name__ == '__main__':
    main()
