'use strict';
(function (root) {
  const number = value => typeof value === 'number' && Number.isFinite(value);
  const format = value => number(value) ? value.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : '暂无数据';
  function platforms(items, query = '', sort = 'complaints-desc') {
    return items.filter(p => p.name.toLowerCase().includes(query.trim().toLowerCase())).slice().sort((a, b) => {
      if (sort === 'name') return a.name.localeCompare(b.name, 'zh-CN');
      if (!number(a.complaints)) return number(b.complaints) ? 1 : a.name.localeCompare(b.name);
      if (!number(b.complaints)) return -1;
      return sort === 'complaints-asc' ? a.complaints - b.complaints : b.complaints - a.complaints;
    });
  }
  function trend(history, platformId, range = 'all', sourceId = null) {
    const records = history.filter(h => !sourceId || h.sourceId === sourceId).slice().sort((a, b) => a.date.localeCompare(b.date));
    if (!records.length) return [];
    const end = Date.parse(records[records.length - 1].date + 'T00:00:00Z');
    const cutoff = range === 'all' ? -Infinity : end - (Number(range) - 1) * 86400000;
    return records.filter(h => Date.parse(h.date + 'T00:00:00Z') >= cutoff).map(h => {
      const entry = h.platforms.find(p => p.id === platformId);
      return { date: h.date, value: entry && number(entry.complaints) ? entry.complaints : null, status: h.status, sourceId: h.sourceId, observedAt: entry?.observedAt || h.fetchedAt || null };
    });
  }
  function calculate(price, quantity, rate) {
    const values = [price, quantity, rate];
    if (values.some(v => v === null || v === undefined || String(v).trim() === '')) throw new Error('请填写票价、张数与收费比例。');
    if (!/^\d+(?:\.\d{1,2})?$/.test(String(price)) || !/^\d+(?:\.\d{1,2})?$/.test(String(rate))) throw new Error('票价和比例最多保留两位小数。');
    const p = Number(price), q = Number(quantity), r = Number(rate);
    if (![p, q, r].every(Number.isFinite) || p <= 0 || p > 1000000 || !Number.isInteger(q) || q < 1 || q > 100 || r < 0 || r > 100) throw new Error('请检查票价、张数与比例的有效范围。');
    const totalCents = Math.round(p * 100) * q;
    const feeCents = Math.round(totalCents * Math.round(r * 100) / 10000);
    return { total: totalCents / 100, fee: feeCents / 100, refund: (totalCents - feeCents) / 100 };
  }
  function csv(rows) {
    return '\uFEFF' + rows.map(row => row.map(value => {
      let cell = value === null || value === undefined ? '' : String(value);
      if (/^[\s]*[=+\-@]/.test(cell)) cell = "'" + cell;
      return '"' + cell.replaceAll('"', '""') + '"';
    }).join(',')).join('\r\n');
  }
  function draft(fields) {
    for (const key of ['event', 'platform', 'purchaseDate', 'requestDate', 'facts', 'request']) {
      if (!String(fields[key] || '').trim()) throw new Error('请完整填写演出、平台、日期、经过与诉求。');
    }
    const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
    if (!validDate(fields.purchaseDate) || !validDate(fields.requestDate) || fields.requestDate < fields.purchaseDate) throw new Error('请检查日期，申请日期不能早于购票日期。');
    return `退票申请 / 沟通记录\n\n演出场次：${fields.event.trim()}\n购票平台：${fields.platform.trim()}\n购票日期：${fields.purchaseDate}\n申请退票日期：${fields.requestDate}\n\n一、事实经过\n${fields.facts.trim()}\n\n二、具体诉求\n${fields.request.trim()}\n\n三、材料清单（请按实际持有情况补充）\n购票订单与付款凭证；购票时的退改规则；退款申请记录及客服沟通记录；与具体情况有关的补充材料。\n\n请核实本申请所述事实与附件，并就处理方案及适用的退票规则予以明确答复。\n\n提交前请自行核对事实、金额及日期，删除不适用内容。`;
  }
  const api = { number, format, platforms, trend, calculate, csv, draft };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Datui = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
