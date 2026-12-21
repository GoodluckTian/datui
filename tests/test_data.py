import copy
from datetime import datetime, timedelta, timezone
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / 'scripts'))
from update_data import load_data, collect, parse_statistics
from validate_data import validate


class DataTests(unittest.TestCase):
    def setUp(self):
        self.data = load_data()
        # Simulate a new collection day regardless of how long live data has accumulated.
        latest = max(datetime.fromisoformat(p['observedAt']) for p in self.data['platforms'])
        day = latest.astimezone(timezone.utc).date() + timedelta(days=1)
        self.first_time = f'{day}T02:00:00+00:00'
        self.second_time = f'{day}T08:00:00+00:00'
        self.day = str(day)

    def test_current_contract(self): validate(self.data)

    def response(self, total=100):
        raw = {'total': total, 'end': 80 if total else 0, 'reply_count': 50 if total else 0}
        return {'raw': raw, 'values': parse_statistics({'code': 200, 'data': raw}), 'url': 'https://api.xfb315.com/brand/getBrandStatistics'}

    def test_success_updates_counts_and_preserves_report_periods(self):
        result = collect(self.data, lambda _: self.response(), now=self.first_time)
        self.assertTrue(all(p['complaints'] == 100 for p in result['platforms']))
        self.assertEqual(result['reports'], self.data['reports'])
        self.assertEqual(result['reviewedAt'], self.data['reviewedAt'])
        self.assertEqual(result['lastSuccessfulFetchAt'], self.first_time)
        validate(result)

    def test_all_failures_preserve_success_times_values_and_history(self):
        def failed(_): raise ValueError('unavailable')
        result = collect(self.data, failed, now=self.first_time)
        for old, new in zip(self.data['platforms'], result['platforms']):
            for key in ('observedAt', 'complaints', 'completedCount', 'replyCount'): self.assertEqual(old[key], new[key])
            self.assertEqual(new['status'], 'stale')
        self.assertEqual(result['history'], self.data['history'])
        self.assertEqual(result['lastSuccessfulFetchAt'], self.data['lastSuccessfulFetchAt'])
        validate(result)

    def test_partial_failure_does_not_claim_new_observation_for_failed_brand(self):
        def partial(platform):
            if platform['id'] == 'damai': raise ValueError('failed')
            return self.response()
        result = collect(self.data, partial, now=self.first_time)
        self.assertEqual(result['platforms'][0]['observedAt'], self.data['platforms'][0]['observedAt'])
        self.assertNotIn('damai', [p['id'] for p in result['history'][-1]['platforms']])
        validate(result)

    def test_same_day_replaces_values_without_erasing_earlier_success(self):
        first = collect(self.data, lambda _: self.response(100), now=self.first_time)
        def partial(platform):
            if platform['id'] == 'damai': raise ValueError('failed')
            return self.response(200)
        second = collect(first, partial, now=self.second_time)
        snapshots = [h for h in second['history'] if h['date'] == self.day]
        self.assertEqual(len(snapshots), 1)
        records = {p['id']: p for p in snapshots[0]['platforms']}
        self.assertEqual(records['damai']['complaints'], 100)
        self.assertEqual(records['damai']['observedAt'], self.first_time)
        self.assertEqual(records['maoyan']['complaints'], 200)
        validate(second)

    def test_zero_is_valid_source_data(self):
        result = collect(self.data, lambda _: self.response(0))
        self.assertTrue(all(p['complaints'] == 0 for p in result['platforms']))
        validate(result)

    def test_invalid_payloads_are_rejected(self):
        for payload in ({'code': 403}, {'code': 200, 'data': {'total': True, 'end': 0, 'reply_count': 0}}, {'code': 200, 'data': {'total': 1, 'end': 2, 'reply_count': 0}}):
            with self.assertRaises((ValueError, KeyError)): parse_statistics(payload)

    def test_incomplete_distribution_and_false_evidence_are_rejected(self):
        for mutate in (lambda d: d['reports'][0]['distribution'][0].update(value=49), lambda d: d['platforms'][0].update(complaints=999)):
            data = copy.deepcopy(self.data); mutate(data)
            with self.assertRaises(AssertionError): validate(data)


if __name__ == '__main__': unittest.main()
