"""Validate report scope, source responses and observation timestamps."""
import math
import re
import sys
from datetime import date, datetime
from pathlib import Path
from urllib.parse import urlparse

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from update_data import load_data, parse_statistics


def finite(value):
    return type(value) in (int, float) and math.isfinite(value)


def timestamp(value):
    assert value and datetime.fromisoformat(value).tzinfo is not None, 'Timestamp must include timezone'


def validate(data):
    assert data['schemaVersion'] == 3, 'Unexpected schema version'
    timestamp(data['reviewedAt'])
    for key in ('lastAttemptAt', 'lastSuccessfulFetchAt'):
        if data.get(key): timestamp(data[key])
    sources = {s['id']: s for s in data['sources']}
    assert len(sources) == len(data['sources']), 'Duplicate source ID'
    for source in sources.values():
        assert urlparse(source['url']).scheme == 'https'
        assert source['scope'] and source['period']
        if source.get('type') != 'api': timestamp(source['verifiedAt'])
    report_ids = [r['id'] for r in data['reports']]
    assert len(report_ids) == len(set(report_ids))
    assert data['defaultReportId'] in report_ids
    for report in data['reports']:
        assert report['sourceId'] in sources
        assert sources[report['sourceId']]['status'] == 'verified'
        assert report['period'] and report['note']
        start, end = report['period'].split(' 至 ')
        assert date.fromisoformat(start) <= date.fromisoformat(end)
        for metric in report['metrics']:
            assert finite(metric['value']) and metric['value'] >= 0
            if metric['unit'] == '%': assert metric['value'] <= 100
        if report['distribution']:
            assert all(finite(d['value']) and 0 <= d['value'] <= 100 for d in report['distribution'])
            assert abs(sum(d['value'] for d in report['distribution']) - 100) <= .1, 'Incomplete distribution'
    platforms = {p['id']: p for p in data['platforms']}
    assert len(platforms) == len(data['platforms']), 'Duplicate platform ID'
    assert len({p['brandId'] for p in platforms.values()}) == len(platforms), 'Duplicate source brand ID'
    for pid, platform in platforms.items():
        assert re.fullmatch(r'[a-z][a-z0-9-]*', pid)
        assert platform['sourceId'] in sources
        assert urlparse(platform['sourceUrl']).scheme == 'https'
        assert platform['status'] in ('pending', 'observed', 'stale', 'unavailable')
        for key in ('complaints', 'completedCount', 'replyCount'):
            value = platform[key]
            assert value is None or type(value) is int and value >= 0, 'Invalid platform count'
        if platform['observedAt']:
            timestamp(platform['observedAt'])
            collection = data['collection'][pid]
            assert collection['lastSuccessAt'] == platform['observedAt']
            values = parse_statistics({'code': 200, 'data': collection['response']})
            assert all(platform[key] == value for key, value in values.items()), 'Evidence/value mismatch'
        elif platform['status'] == 'observed':
            raise AssertionError('Observed values need a successful timestamp')
    seen = set()
    for snapshot in data['history']:
        date.fromisoformat(snapshot['date'])
        timestamp(snapshot['fetchedAt'])
        key = (snapshot['date'], snapshot['sourceId'])
        assert key not in seen, 'Duplicate daily source snapshot'
        seen.add(key)
        assert snapshot['status'] == 'observed'
        ids = [p['id'] for p in snapshot['platforms']]
        assert len(ids) == len(set(ids))
        for observation in snapshot['platforms']:
            assert observation['id'] in platforms
            assert type(observation['complaints']) is int and observation['complaints'] >= 0
            timestamp(observation['observedAt'])
    for case in data['cases']:
        assert urlparse(case['sourceUrl']).scheme == 'https'
        assert date.fromisoformat(case['complaintAt']) <= date.fromisoformat(case['publishedAt'])
        assert case['outcome']
    return data


if __name__ == '__main__':
    data = validate(load_data())
    print(f"Validated {len(data['reports'])} reports, {len(data['platforms'])} platforms and {len(data['history'])} successful daily snapshots.")
