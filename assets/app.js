'use strict';
(() => {
  const { $, escape, safeUrl, date, time, download } = window.DatuiUI;
  const C = window.Datui;
  function fail(message) {
    $('dataStatus').textContent = message;
    $('metrics').innerHTML = '<p class="empty">数据未能加载，请刷新后重试。不会用旧统计替代。</p>';
    for (const id of ['exportPlatforms', 'exportTrend']) $(id).disabled = true;
  }
  if (typeof SITE_DATA === 'undefined' || SITE_DATA.schemaVersion !== 3) { fail('数据文件未能加载。退票指南与工具页仍可使用。'); return; }
  const data = SITE_DATA;
  const sources = new Map(data.sources.map(s => [s.id, s]));
  const latest = data.reports.find(r => r.id === data.defaultReportId);
  const successful = data.platforms.filter(p => p.status === 'observed').length;
  const latestSource = sources.get(latest.sourceId);
  $('heroPercent').textContent = C.format(latest.metrics[0].value) + '%';
  $('heroSource').href = safeUrl(latestSource.url);
  $('heroSource').target = '_blank'; $('heroSource').rel = 'noopener noreferrer';
  $('dataStatus').innerHTML = `<span><strong>● ${successful}/${data.platforms.length} 个平台本次采集成功</strong></span><span>最近取数：${escape(time(data.lastSuccessfulFetchAt))}</span><span>最近月报：${escape(latestSource.publishedAt)}</span>`;
  $('scopeNote').textContent = data.scopeNote;
  $('reportSelect').innerHTML = data.reports.map(r => `<option value="${escape(r.id)}">${escape(r.title)}</option>`).join('');
  $('reportSelect').value = data.defaultReportId;
  function renderReport() {
    const report = data.reports.find(r => r.id === $('reportSelect').value), source = sources.get(report.sourceId);
    $('reportScope').textContent = report.period + ' · ' + report.note;
    $('metrics').innerHTML = report.metrics.map(metric => `<article class="metric"><p class="metric-label">${escape(metric.label)}</p><p class="metric-value">${metric.prefix ? '<small>' + escape(metric.prefix) + '</small> ' : ''}${escape(C.format(metric.value))}<small>${escape(metric.unit)}</small></p><p class="metric-note">${escape(source.publisher)} · ${escape(report.period)}</p></article>`).join('');
    $('distribution').innerHTML = report.distribution.map((item, i) => `<div class="distribution-item"><div><span>${escape(item.name)}</span><strong>${escape(C.format(item.value))}%</strong></div><div class="distribution-track"><span style="width:${item.value}%;opacity:${1 - i * .1}"></span></div></div>`).join('');
    $('distribution').hidden = !report.distribution.length;
    $('metricSource').innerHTML = `来源：<a href="${escape(safeUrl(source.url))}" target="_blank" rel="noopener noreferrer">${escape(source.name)} ↗</a> · 发布：${escape(source.publishedAt)} · 核对：${escape(date(source.verifiedAt))}。${report.sampleSize === null ? '原报告未披露确切样本总量，不据占比推算总数。' : ''}`;
    $('reportRanking').textContent = report.ranking.length ? '源报告投诉量排序：' + report.ranking.join(' → ') + '。各平台具体数量未披露，此排序不使用下方其他来源的累计值。' : '';
  }
  $('reportSelect').addEventListener('change', renderReport); renderReport();
  $('collectionSummary').innerHTML = `<span class="tag">成功取数 ${successful} / ${data.platforms.length}</span><span>公开接口每 6 小时尝试更新；以下时间为源站取数时间，不是投诉发生时间。</span>`;
  let visiblePlatforms = [];
  function renderPlatforms() {
    visiblePlatforms = C.platforms(data.platforms, $('platformSearch').value, $('platformSort').value);
    $('platformCount').textContent = `显示 ${visiblePlatforms.length} / ${data.platforms.length} 个平台`;
    $('platformRows').innerHTML = visiblePlatforms.map(p => `<tr data-platform-id="${escape(p.id)}"><th scope="row"><a class="platform-name" href="${escape(safeUrl(p.sourceUrl))}" target="_blank" rel="noopener noreferrer">${escape(p.name)} ↗</a></th><td class="complaint-count">${escape(C.format(p.complaints))}</td><td>${escape(C.format(p.completedCount))}</td><td>${escape(C.format(p.replyCount))}</td><td><span class="record-state ${p.status === 'observed' ? 'fresh' : ''}">${p.status === 'observed' ? '本次采集成功' : p.observedAt ? '本次更新失败，保留上次值' : '暂无成功采集'}</span><small class="record-time">${escape(time(p.observedAt))}</small></td></tr>`).join('') || '<tr><td colspan="5" class="empty">没有匹配的平台，请更换名称。</td></tr>';
    $('exportPlatforms').disabled = !visiblePlatforms.length;
  }
  $('platformSearch').addEventListener('input', renderPlatforms); $('platformSort').addEventListener('change', renderPlatforms); renderPlatforms();
  $('exportPlatforms').addEventListener('click', () => download('datui-current-platforms.csv', C.csv([
    ['平台ID', '平台', '源站累计投诉', '源站已完成（非实际退款）', '源站已回复', '成功采集时间UTC', '本次状态', '统计范围', '来源'],
    ...visiblePlatforms.map(p => [p.id, p.name, p.complaints, p.completedCount, p.replyCount, p.observedAt, p.status, '该品牌全部投诉，非仅演唱会；累计起始日期未披露', p.sourceUrl])
  ]), 'text/csv;charset=utf-8'));
  $('trendPlatform').innerHTML = data.platforms.map(p => `<option value="${escape(p.id)}">${escape(p.name)}</option>`).join('');
  let currentTrend = [];
  function renderTrend() {
    const platform = data.platforms.find(p => p.id === $('trendPlatform').value);
    currentTrend = C.trend(data.history, platform.id, $('trendRange').value, platform.sourceId);
    const valid = currentTrend.filter(r => C.number(r.value));
    $('exportTrend').disabled = !currentTrend.length;
    $('trendRows').innerHTML = currentTrend.map(r => `<tr><td>${escape(r.date)}</td><td>${escape(C.format(r.value))}</td><td>${escape(time(r.observedAt))}</td></tr>`).join('') || '<tr><td colspan="3" class="empty">尚无成功采集记录。</td></tr>';
    if (valid.length < 2) {
      $('trendChart').innerHTML = `<div class="empty"><p>${valid.length ? '已记录首日真实采集值，趋势正在积累。' : '尚无足够的成功采集记录。'}</p>${valid.length ? `<p class="first-observation">${escape(platform.name)} · ${escape(C.format(valid[0].value))} 件</p>` : ''}</div>`;
      $('trendNote').textContent = '累计取得至少两个自然日的成功记录后显示趋势；旧版未验证曲线不会拼接到这里。'; return;
    }
    const W = 920, H = 250, L = 70, R = 24, T = 18, B = 42;
    const values = valid.map(r => r.value), min = Math.min(...values), max = Math.max(...values);
    const padding = Math.max((max - min) * .15, max * .002, 1), low = Math.max(0, min - padding), high = max + padding;
    const start = Date.parse(currentTrend[0].date), end = Date.parse(currentTrend.at(-1).date);
    const x = r => L + (Date.parse(r.date) - start) / (end - start || 1) * (W - L - R);
    const y = r => T + (high - r.value) / (high - low || 1) * (H - T - B);
    let path = '', previous = null;
    for (const record of currentTrend) {
      if (!C.number(record.value)) { previous = null; continue; }
      const adjacent = previous && Date.parse(record.date) - Date.parse(previous.date) === 86400000;
      path += `${adjacent ? 'L' : 'M'}${x(record).toFixed(2)},${y(record).toFixed(2)} `; previous = record;
    }
    const ticks = [0, 1, 2, 3].map(i => {
      const value = low + (high - low) * i / 3, yy = T + (H - T - B) * (1 - i / 3);
      return `<line x1="${L}" y1="${yy}" x2="${W - R}" y2="${yy}" stroke="#303237"/><text class="chart-label" x="${L - 10}" y="${yy + 4}" text-anchor="end">${escape(C.format(Math.round(value)))}</text>`;
    }).join('');
    const dots = valid.map(r => `<circle cx="${x(r)}" cy="${y(r)}" r="3" fill="#f17c61"><title>${escape(r.date)}：${escape(C.format(r.value))} 件</title></circle>`).join('');
    $('trendChart').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="trendTitle trendDesc"><title id="trendTitle">${escape(platform.name)}成功采集的累计投诉量</title><desc id="trendDesc">纵轴局部放大；缺失日期断线。下方可展开查看原始数值。</desc>${ticks}<path d="${path}" fill="none" stroke="#f17c61" stroke-width="2.5"/>${dots}<text class="chart-label" x="${L}" y="${H - 12}">${escape(currentTrend[0].date)}</text><text class="chart-label" x="${W - R}" y="${H - 12}" text-anchor="end">${escape(currentTrend.at(-1).date)}</text></svg>`;
    $('trendNote').textContent = `${currentTrend[0].date} 至 ${currentTrend.at(-1).date} · ${valid.length} 个自然日成功记录。纵轴局部放大；累计量差值不代表新发生投诉，源站可能补录或修订。`;
  }
  $('trendPlatform').addEventListener('change', renderTrend); $('trendRange').addEventListener('change', renderTrend); renderTrend();
  $('exportTrend').addEventListener('click', () => download(`datui-observations-${$('trendPlatform').value}.csv`, C.csv([
    ['日期UTC', '平台ID', '累计投诉量', '实际采集时间UTC', '来源'],
    ...currentTrend.map(r => [r.date, $('trendPlatform').value, r.value, r.observedAt, '消费保公开品牌累计统计'])
  ]), 'text/csv;charset=utf-8'));
  function renderCases() {
    const query = $('caseSearch').value.trim().toLowerCase();
    const cases = data.cases.filter(c => [c.title, ...c.tags, c.summary].join(' ').toLowerCase().includes(query));
    $('caseCards').innerHTML = cases.map(c => `<article class="card case-card"><div class="case-tags">${c.tags.map(t => `<span class="tag">${escape(t)}</span>`).join('')}</div><h3>${escape(c.title)}</h3><p>${escape(c.summary)}</p><p>投诉日期 ${escape(c.complaintAt)} · 报道 ${escape(c.publishedAt)}</p><div class="case-meta">${escape(c.outcome)}</div><div class="case-actions"><a href="${escape(safeUrl(c.sourceUrl))}" target="_blank" rel="noopener noreferrer">${escape(c.sourceName)} ↗</a><a href="help.html?scenario=${encodeURIComponent(c.scenario)}#tools">处理这类问题 →</a></div></article>`).join('') || '<p class="empty">没有匹配的公开报道，请更换关键词。</p>';
  }
  $('caseSearch').addEventListener('input', renderCases); renderCases();
  $('sourceCards').innerHTML = data.sources.map(source => `<article class="card source-card"><span class="source-state">${source.type === 'api' ? '公开接口 · 定时采集' : '原始报告 · 已核对'}</span><h3>${escape(source.name)}</h3><dl><dt>机构</dt><dd>${escape(source.publisher)}</dd><dt>范围</dt><dd>${escape(source.scope)}</dd><dt>统计期间</dt><dd>${escape(source.period)}</dd><dt>${source.type === 'api' ? '最近成功取数' : '报告发布日期'}</dt><dd>${escape(source.type === 'api' ? time(data.lastSuccessfulFetchAt) : source.publishedAt)}</dd></dl><a class="text-link" href="${escape(safeUrl(source.url))}" target="_blank" rel="noopener noreferrer">查看来源 ↗</a></article>`).join('');
  $('revisionNotes').innerHTML = data.notices.map(note => `<li>${escape(note)}</li>`).join('');
})();
