// Shared base-case screen exhibits; the summary and detailed pages use the same results.
import {CURE, BASE, SCREEN_DETAIL} from './data.js';
import {baseScreen, BASE_SCREEN, record, thresholdToEnter} from './screen.js';
import {$, esc} from './site.js';

export function renderScreenTable(host, {withStage1 = false} = {}) {
  const result = baseScreen();
  host.innerHTML = result.stage2.map(row => {
    const s = record(row.code).stage2;
    const chip = row.result === 'Shortlisted' ? 'ok' : row.result === 'Runner-up' ? 'wait' : 'mute';
    const flag = text => `<span class="flag">${text}</span>`;
    return `<tr${row.result === 'Shortlisted' ? ' class="hl"' : ''}><th scope="row">${esc(row.name)}</th>`
      + (withStage1 ? `<td class="n">${row.stage1Rank}</td>` : '')
      + `<td>$${s.bookUSDbn.toFixed(1)}bn<small>${esc(s.bookLabel)} ${s.bookSource}</small>${s.oldBook ? flag('old') : ''}</td>`
      + `<td>${(row.signal * 100).toFixed(1)}%<small>${esc(s.signalLabel)} ${s.signalSource}</small>${s.proxy ? flag('proxy') : ''}${s.oldSignal ? flag('old') : ''}</td>`
      + `<td class="n">${s.price.toFixed(2)}</td><td class="n">$${row.feePoolUSDm.toFixed(0)}M</td>`
      + `<td class="n">${row.ability} of 8</td><td class="n"><b>${row.score.toFixed(2)}</b></td>`
      + `<td><span class="chip ${chip}">${row.result}</span></td></tr>`;
  }).join('');
}

export function renderScreenSummary() {
  const r = baseScreen(), kos = r.stage1.knockedOut;
  const count = k => kos.filter(x => x.ko === k).length;
  $('screenFunnel').innerHTML = [
    ['Long list', `${SCREEN_DETAIL.length} countries`, "Next to a live Murphy market or a client's footprint, plus large emerging markets"],
    ['Knock-outs', `${r.stage1.survivors.length} remain`, `Out: ${count('K2')} with bank NPL under ${BASE_SCREEN.minNPL}%, ${count('K1')} below the debt floor or missing data, ${count('K3')} with no way in`],
    ['Stage 1', `Top ${BASE_SCREEN.topN}`, 'Ranked half on attractiveness and half on ability to win'],
    ['Stage 2', `${r.shortlist.length} shortlisted`, 'Re-tested on national consumer-credit data'],
  ].map(([label, title, text], i) => `<div class="step${i === 3 ? ' end' : ''}"><i>${label}</i><b>${title}</b><span>${text}</span></div>`).join('');
  renderScreenTable($('screenStage2'));
}

export function renderScreenThresholds() {
  for (const code of ['AT', 'IE', 'FI', 'DK', 'IN', 'GR']) {
    const value = thresholdToEnter(code);
    document.querySelectorAll(`[data-k="threshold-${code}"]`).forEach(el => {
      el.textContent = value == null ? 'not reachable' : (value * 100).toFixed(2) + '%';
    });
  }
  document.querySelectorAll('[data-screen-formula]').forEach(el => {
    el.textContent = `book × signal × ${BASE.K} × ${Math.round(CURE * 100)}% × ${BASE.fee}% × price`;
  });
}
