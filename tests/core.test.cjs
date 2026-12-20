'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const C = require('../assets/core.js');

test('platform identity survives reordering, filtering and missing values', () => {
  const source = [
    { id: 'motianlun', name: '摩天轮票务', complaints: 3378 },
    { id: 'fenwandao', name: '纷玩岛', complaints: 477 },
    { id: 'unknown', name: '缺失', complaints: null }
  ];
  const sorted = C.platforms(source, '', 'complaints-asc');
  assert.deepEqual(sorted.map(p => [p.id, p.complaints]), [['fenwandao', 477], ['motianlun', 3378], ['unknown', null]]);
  assert.equal(C.platforms(source, '  摩天轮 ')[0].complaints, 3378);
  assert.equal(source[0].id, 'motianlun');
  assert.deepEqual(C.platforms(source, '不存在'), []);
});
test('zero is a real observation; missing values are not zero', () => {
  assert.equal(C.format(0), '0');
  for (const value of [null, undefined, NaN, Infinity, '12']) assert.equal(C.format(value), '暂无数据');
});
test('history windows use calendar days, sort dates and preserve missing counts', () => {
  const history = [
    { date: '2026-12-20', sourceId: 'a', status: 'unverified', platforms: [{ id: 'p', complaints: 100 }] },
    { date: '2026-11-20', sourceId: 'a', status: 'unverified', platforms: [{ id: 'p', complaints: 80 }] },
    { date: '2026-12-01', sourceId: 'a', status: 'unverified', platforms: [] },
    { date: '2026-12-01', sourceId: 'b', status: 'unverified', platforms: [{ id: 'p', complaints: 9999 }] }
  ];
  assert.deepEqual(C.trend(history, 'p', '30', 'a').map(p => [p.date, p.value]), [['2026-12-01', null], ['2026-12-20', 100]]);
  assert.equal(C.trend(history, 'p', 'all', 'a').length, 3);
  assert.deepEqual(C.trend([], 'p'), []);
});
test('refund calculation covers free, partial and full charges', () => {
  assert.deepEqual(C.calculate('680', '2', '20'), { total: 1360, fee: 272, refund: 1088 });
  assert.deepEqual(C.calculate('0.10', '3', '0'), { total: .3, fee: 0, refund: .3 });
  assert.deepEqual(C.calculate('999.99', '1', '100'), { total: 999.99, fee: 999.99, refund: 0 });
  const result = C.calculate('100.01', '3', '33.33');
  assert.equal(Math.round((result.fee + result.refund) * 100), Math.round(result.total * 100));
});
test('refund calculator rejects invalid quantities and percentages', () => {
  for (const values of [['', '1', '20'], ['0', '1', '20'], ['680', '1.5', '20'], ['680', '101', '20'], ['680', '1', '-1'], ['680', '1', '101'], ['1.001', '1', '20'], ['NaN', '1', '20']]) assert.throws(() => C.calculate(...values));
});
test('CSV quotes values and neutralizes spreadsheet formula cells', () => {
  const result = C.csv([['平台', '=HYPERLINK("x")', 'a,b', null, 0]]);
  assert.ok(result.startsWith('\uFEFF'));
  assert.ok(result.includes('"\'=HYPERLINK(""x"")"'));
  assert.ok(result.includes('"a,b","","0"'));
});
test('drafts contain user facts without fabricated promises or legal claims', () => {
  const fields = { event: '测试场次', platform: '测试平台', purchaseDate: '2026-12-01', requestDate: '2026-12-02', facts: '平台已回复，仍在协商。', request: '请明确收费依据。' };
  const result = C.draft(fields);
  for (const value of Object.values(fields)) assert.ok(result.includes(value));
  assert.throws(() => C.draft({ ...fields, requestDate: '2026-11-30' }));
  assert.throws(() => C.draft({ ...fields, requestDate: '2026-02-31' }));
  assert.throws(() => C.draft({ ...fields, facts: ' ' }));
});
