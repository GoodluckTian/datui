'use strict';
(() => {
  const { $, escape, money, download } = window.DatuiUI;
  const C = window.Datui;
  const common = ['购票订单与付款凭证（可先遮盖个人信息）', '购票时展示的退票规则与时间窗口截图', '退票申请时间、平台回复与沟通记录'];
  const scenarioItems = {
    personal: ['行程变动说明，以及与申请有关的时间记录'],
    cancelled: ['主办方发布的取消、延期公告', '平台后续通知及已提供的退票方案'],
    fee: ['票款、扣费明细与退款到账记录', '适用收费阶段的规则截图和申请时间'],
    blocked: ['票面座位信息与购票页面视线提示', '从实际座位拍摄的视线照片或视频', '现场向工作人员反馈的时间和处理记录'],
    health: ['申请原因与时间线说明', '相关证明是否需要提交，先向受理渠道确认']
  };
  const checkedByScenario = new Map();
  function renderChecklist() {
    const selected = $('scenario').value, items = [...common, ...scenarioItems[selected]];
    const checked = checkedByScenario.get(selected) || new Set();
    $('checklist').innerHTML = items.map((item, i) => `<label class="check-item"><input type="checkbox" value="${i}" ${checked.has(i) ? 'checked' : ''}><span>${escape(item)}</span></label>`).join('') + `<p class="check-progress" aria-live="polite">已整理 ${checked.size} / ${items.length} 项</p>`;
  }
  $('scenario').addEventListener('change', renderChecklist);
  $('checklist').addEventListener('change', event => {
    const key = $('scenario').value, checked = checkedByScenario.get(key) || new Set(), index = Number(event.target.value);
    event.target.checked ? checked.add(index) : checked.delete(index); checkedByScenario.set(key, checked);
    $('checklist').querySelector('.check-progress').textContent = `已整理 ${checked.size} / ${$('checklist').querySelectorAll('input').length} 项`;
  });
  const requestedScenario = new URLSearchParams(location.search).get('scenario');
  if (Object.hasOwn(scenarioItems, requestedScenario)) $('scenario').value = requestedScenario;
  renderChecklist();
  $('calculator').addEventListener('submit', event => {
    event.preventDefault(); const f = new FormData(event.currentTarget);
    try { const result = C.calculate(f.get('price'), f.get('quantity'), f.get('rate'));
      $('calculatorResult').innerHTML = `<div class="result-pair"><span>预计可退票款</span><strong>¥ ${money(result.refund)}</strong></div><p>票款合计 ¥ ${money(result.total)}　·　预计手续费 ¥ ${money(result.fee)}</p>`;
    } catch (error) { $('calculatorResult').textContent = error.message; }
  });
  $('draftForm').addEventListener('submit', event => {
    event.preventDefault();
    try { $('draftOutput').value = C.draft(Object.fromEntries(new FormData(event.currentTarget))); $('draftMessage').textContent = '草稿已生成，可继续修改。'; }
    catch (error) { $('draftMessage').textContent = error.message; }
  });
  $('copyDraft').addEventListener('click', async () => {
    if (!$('draftOutput').value.trim()) { $('draftMessage').textContent = '请先生成或填写草稿。'; return; }
    try { await navigator.clipboard.writeText($('draftOutput').value); $('draftMessage').textContent = '已复制。'; }
    catch { $('draftOutput').focus(); $('draftOutput').select(); $('draftMessage').textContent = '请按 Ctrl/Cmd+C 复制选中的草稿。'; }
  });
  $('downloadDraft').addEventListener('click', () => {
    if (!$('draftOutput').value.trim()) { $('draftMessage').textContent = '请先生成或填写草稿。'; return; }
    download('退票申请草稿.txt', $('draftOutput').value, 'text/plain;charset=utf-8'); $('draftMessage').textContent = '已下载当前编辑后的草稿。';
  });
})();
