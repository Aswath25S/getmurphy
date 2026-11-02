// sections.js: renderers for the exhibits, shared by the framework pages and the country pages.
import {C, ORDER, BASE, GM, FIT, RISKS, DIM, PH, VLOG, SRC} from './data.js';
import {computeAll, isBase, weightedScores, baseWeights, fitAverages, fmt, money} from './model.js';
import {SOURCE_REVIEW, SOURCE_REVIEW_DEFAULT, AUDIT_NOTES} from './audit-notes.js';
import {scenarioSync, readScenario} from './scenario.js';
import {downloadFinancials} from './export.js';
import {financialLedger, ledgerValue, LEDGER_NOTE, displayedWeights} from './ledger.js';
import {barRows, harvey} from './charts.js';
import {VERDICTS, MARKET, COMPETITION, NEXT, TRIGGERS} from './content.js';
import {$, esc, href, countryPath} from './site.js';

const CHECK = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.5l2.5 2.5L11 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const andList = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];
export const sevChip = s => `<span class="chip ${s === 'High' ? 'no' : s === 'Med' ? 'wait' : 'ok'}">${s}</span>`;

/* ---------- verdicts ---------- */
// The green band: one cell per market, each linking to its country case.
export function renderVerdictBand(host) {
  host.innerHTML = ORDER.map(c => {
    const v = VERDICTS[c];
    return `<div class="v"><span class="chip${v.go ? ' go' : ''}">${v.go ? CHECK : ''}${v.status}</span><h3>${C[c].name}</h3>`
      + `<p class="one">${v.one}</p><p class="body">${v.body}</p>`
      + `<a class="more" href="${href(countryPath(c))}">Read the ${C[c].name} case <span aria-hidden="true">→</span></a></div>`;
  }).join('');
}

export const verdictChip = c => `<span class="chip ${VERDICTS[c].chip}">${VERDICTS[c].go ? CHECK : ''}${VERDICTS[c].status}</span>`;

/* ---------- Exhibits 4 and 5: market ---------- */
export function renderMarketTable(tbody) {
  const cell = ([v, note]) => `<td>${v}<small>${note}</small></td>`;
  tbody.innerHTML = ORDER.map(c => {
    const r = MARKET[c];
    return `<tr${c === 'PL' ? ' class="hl"' : ''}><th>${C[c].name}</th>${cell(r.book)}${cell(r.growth)}${cell(r.signal)}<td>${r.land}</td></tr>`;
  }).join('');
}

export function renderPoolChart(host, m) {
  barRows(host, ORDER.map(c => ({
    key: c, label: C[c].name, v: m[c].pool, hi: c === 'PL',
    tip: () => `<b>${C[c].name}</b><br>Fee pool $${m[c].pool.toFixed(0)}M a year<br>Book $${(C[c].book / 1e9).toFixed(0)}bn · ${C[c].sig} · price index ${C[c].price.toFixed(2)}`,
  })), {min: 0, max: Math.max(...ORDER.map(c => m[c].pool)) * 1.05, show: v => money(v, 0)});
}

/* ---------- Exhibit 6: competition ---------- */
export function competitionCard(c, {withName = true} = {}) {
  const x = COMPETITION[c];
  const meter = [1, 2, 3, 4, 5].map(i => `<i${i <= x.intensity ? ' class="f"' : ''}></i>`).join('');
  return `<article class="cc"><span class="label">${withName ? C[c].name + ' · ' : ''}Intensity ${x.intensity} of 5</span>`
    + `<div class="meter" aria-hidden="true">${meter}</div>`
    + `<ul>${x.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`
    + `<p class="ws"><b>Open space:</b> ${x.open}</p></article>`;
}

/* ---------- Exhibit 7: fit ---------- */
export function renderFitTable(tbody) {
  tbody.innerHTML = FIT.map(([dim, vals, notes]) =>
    `<tr><th>${esc(dim)}</th>${vals.map((v, i) => `<td><span class="hb">${harvey(v)}<span><span class="sr">${v} of 4. </span>${esc(notes[i])}</span></span></td>`).join('')}</tr>`
  ).join('') + `<tr class="hl"><th>Average (of 4)</th>${fitAverages().map(a => `<td><b>${a.toFixed(1)}</b></td>`).join('')}</tr>`;
}

export function renderHarveyLegend(host) {
  host.innerHTML = ['None', 'Weak', 'Partial', 'Strong', 'Full'].map((name, v) => `<span class="hb">${harvey(v)}${name}</span>`).join('');
}

/* ---------- Exhibit 9: risks ---------- */
// With a country code, that country's risks only; otherwise every country, grouped under its name.
export function renderRisks(host, code) {
  const risk = ([, title, body, likelihood, impact]) =>
    `<div class="risk"><div class="what"><b>${esc(title)}</b><span>${esc(body)}</span></div>`
    + `<div class="lv"><div>Likelihood ${sevChip(likelihood)}</div><div>Impact ${sevChip(impact)}</div></div></div>`;
  host.classList.add('single');
  host.innerHTML = (code ? [code] : ORDER).map(c => {
    const rows = RISKS.filter(r => r[0] === C[c].name).map(risk).join('');
    return code ? rows : `<div class="rgroup"><h3 class="rg-h">${esc(C[c].name)}</h3>${rows}</div>`;
  }).join('');
}

/* ---------- Exhibit 8: financial model (live) ---------- */
export function initFinancials() {
  const sFee = $('sFee'), sK = $('sK'), sShare = $('sShare');
  const set = ({fee, K, share}) => { sFee.value = fee; sK.value = K; sShare.value = share; };

  const inputs = {fee: sFee, K: sK, share: sShare};
  const values = () => Object.fromEntries(Object.entries(inputs).map(([k, el]) => [k, +el.value]));
  const updateURL = scenarioSync('fin', values, BASE);
  const exportButton = document.createElement('button');
  exportButton.type = 'button'; exportButton.className = 'btn'; exportButton.dataset.action = 'export'; exportButton.textContent = 'Download model CSV';
  exportButton.addEventListener('click', () => downloadFinancials(values()));
  // The pre-rendered page already holds a copy of this button, without its handler; replace it.
  $('finActions').querySelector('[data-action="export"]')?.remove();
  $('finActions').prepend(exportButton);

  function render() {
    const params = {fee: +sFee.value, K: +sK.value, share: +sShare.value};
    $('oFee').textContent = params.fee.toFixed(1) + '%';
    $('oK').textContent = String(+params.K.toFixed(2)) + '× bad loans';
    $('oShare').textContent = params.share + '%';
    $('scen').lastElementChild.textContent = isBase(params) ? 'Base case' : 'Custom scenario';

    const m = computeAll(params);

    const cums = ORDER.map(c => m[c].cum);
    barRows($('cumChart'), ORDER.map(c => ({
      key: c, label: C[c].name, v: m[c].cum, hi: c === 'PL',
      tip: () => `<b>${C[c].name}</b><br>Y1 ${fmt(m[c].con[0])} · Y2 ${fmt(m[c].con[1])} · Y3 ${fmt(m[c].con[2])} ($M)<br>Break-even share ${m[c].be.toFixed(1)}%`,
    })), {min: Math.min(0, ...cums) * 1.15, max: Math.max(0.5, ...cums) * 1.1, show: v => money(v, 1)});

    $('finTable').tBodies[0].innerHTML = ORDER.map(c => {
      const r = m[c], x = C[c], ledger = financialLedger(r, x.cost);
      // Every amount carries its unit; ledger values are exact to $1,000, team costs to $0.1M.
      const usd = v => { const s = ledgerValue(v); return s.startsWith('−') ? `−$${s.slice(1)}M` : `$${s}M`; };
      return `<tr${c === 'PL' ? ' class="hl"' : ''}><th><a href="${href(countryPath(c))}">${x.name}</a></th><td class="n">${money(r.pool, 0)}</td>`
        + ledger.revenue.map(v => `<td class="n">${usd(v)}</td>`).join('')
        + `<td class="n">${x.cost.map(v => money(v)).join(' / ')}</td><td class="n">${usd(ledger.contribution[2])}</td><td class="n">${r.be.toFixed(2)}%</td><td class="n">${r.be3.toFixed(2)}%</td></tr>`;
    }).join('');

    const positive = ORDER.filter(c => m[c].cum > 0).map(c => C[c].name);
    const leader = ORDER.slice().sort((a, b) => m[b].cum - m[a].cum)[0];
    $('finNote').textContent = positive.length
      ? `${C[leader].name} keeps the most. ${andList(positive)} ${positive.length > 1 ? 'pay' : 'pays'} back the local team within 3 years.`
      : 'At these settings, no market pays back its local team within 3 years.';
    // Explain any market that still loses money in year 3: what is left of its revenue after call costs is below its team cost.
    const short = ORDER.filter(c => m[c].con[2] < 0).map(c =>
      ` ${C[c].name} still loses money in year 3: its ${money(m[c].rev[2])} of revenue leaves ${money(m[c].rev[2] * GM)} after call costs, less than its ${money(C[c].cost[2])} team.`);
    $('finNote').textContent += short.join('');
  }

  $('finRounding').textContent = LEDGER_NOTE;
  set(readScenario('fin', BASE, inputs));
  [sFee, sK, sShare].forEach(s => s.addEventListener('input', () => { render(); updateURL(); }));
  $('resetFin').addEventListener('click', () => { set(BASE); render(); updateURL(); });
  render();
}

/* ---------- Exhibit 10: scorecard (live) ---------- */
export function initScorecard() {
  $('scoreTable').tBodies[0].innerHTML = DIM.map(([k, label, , scores]) =>
    `<tr><th>${esc(label)}</th><td class="n"><span class="wcell"><input type="range" id="w-${k}" min="0" max="50" step="5" aria-label="Weight for ${esc(label)}"><output id="ow-${k}" for="w-${k}"></output></span></td>`
    + scores.map(s => `<td class="n">${s}</td>`).join('') + '</tr>'
  ).join('') + `<tr class="hl"><th>Weighted score</th><td></td>${ORDER.map(c => `<td class="n"><b id="tot-${c}"></b></td>`).join('')}</tr>`;

  const defaults = Object.fromEntries(DIM.map(([k, , w]) => [k, w]));
  const inputs = Object.fromEntries(DIM.map(([k]) => [k, $('w-' + k)]));
  const values = () => Object.fromEntries(Object.entries(inputs).map(([k, el]) => [k, +el.value]));
  const updateURL = scenarioSync('score', values, defaults);
  const set = ws => DIM.forEach(([k], i) => { $('w-' + k).value = ws[i]; });
  function render() {
    const ws = DIM.map(([k]) => +$('w-' + k).value);
    const sum = ws.reduce((a, b) => a + b, 0);
    const shown = displayedWeights(ws);
    DIM.forEach(([k], i) => { $('ow-' + k).textContent = shown[i].toFixed(1) + '%'; });
    const ranked = weightedScores(ws);
    ranked.forEach(r => { $('tot-' + r.code).textContent = r.score.toFixed(2); });
    barRows($('rankChart'), ranked.map((r, i) => ({
      key: r.code, rank: sum ? i + 1 : null, label: C[r.code].name, v: r.score, hi: r.code === 'PL',
      tip: () => `<b>${C[r.code].name}</b><br>Overall score ${r.score.toFixed(2)} of 5`,
    })), {min: 0, max: 5, show: v => v.toFixed(2)});
    const [first, second] = ranked;
    $('rankNote').textContent = sum
      ? (Math.abs(first.score - second.score) < 1e-10 ? `${ranked.filter(r => Math.abs(r.score - first.score) < 1e-10).map(r => C[r.code].name).join(' and ')} tie for first at ${first.score.toFixed(2)}.` : `${C[first.code].name} ranks first, ${(first.score - second.score).toFixed(2)} points ahead of ${C[second.code].name}.`)
      : 'Set at least one weight above zero to rank the markets.';
  }

  const initial = readScenario('score', defaults, inputs);
  set(DIM.map(([k]) => initial[k]));
  DIM.forEach(([k]) => $('w-' + k).addEventListener('input', () => { render(); updateURL(); }));
  $('resetW').addEventListener('click', () => { set(baseWeights()); render(); updateURL(); });
  render();
}

/* ---------- Exhibit 11: plan tabs ---------- */
export function buildPlan(tlist, phases) {
  tlist.innerHTML = PH.map(([when, name], i) =>
    `<li role="presentation"><button type="button" role="tab" id="tab-${i}" aria-controls="ph-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><small>${esc(when)}</small>${esc(name)}</button></li>`
  ).join('');
  phases.innerHTML = PH.map(([when, name, title, rows], i) =>
    `<div class="app phase" role="tabpanel" id="ph-${i}" aria-labelledby="tab-${i}"${i ? ' hidden' : ''}>`
    + `<div class="app-h"><b>${esc(name)}: ${esc(title)}</b><span class="rt">${esc(when)}</span></div>`
    + `<div class="app-b">${rows.map(([k, v]) => `<div class="prow"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}</div></div>`
  ).join('');

  const tabs = [...tlist.querySelectorAll('[role="tab"]')];
  const select = i => tabs.forEach((t, j) => {
    t.setAttribute('aria-selected', String(i === j));
    t.tabIndex = i === j ? 0 : -1;
    $('ph-' + j).hidden = i !== j;
  });
  const KEYS = {ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1};
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', e => {
      let n;
      if (e.key in KEYS) n = (i + KEYS[e.key] + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      else return;
      e.preventDefault();
      select(n);
      tabs[n].focus();
    });
  });
}

export function nextCard(c) {
  const x = NEXT[c];
  return `<div class="cc"><span class="chip ${x.chip}">${x.label}</span><p class="sub2">${x.text}</p></div>`;
}

// Exhibit 12. With a country code, only the triggers that affect that market.
export function renderTriggers(host, code) {
  host.innerHTML = TRIGGERS.filter(([codes]) => !code || codes.includes(code))
    .map(([, text]) => `<li><span>${text}</span></li>`).join('');
}

/* ---------- Method: verification log and sources ---------- */
export function renderMethod() {
  const model = computeAll(BASE);
  $('numericAudit').tBodies[0].innerHTML = ORDER.map(code => {
    const r = model[code];
    return `<tr><th scope="row">${C[code].name}</th><td class="n">${money(r.pool, 2)}</td><td class="n">${money(r.cum, 2)}</td><td class="n">${r.be.toFixed(2)}%</td><td class="n">${r.be3.toFixed(2)}%</td></tr>`;
  }).join('');
  $('auditNotes').innerHTML = AUDIT_NOTES.map(note => `<li>${esc(note)}</li>`).join('');
  // The last column holds the status chip markup from data.js, so it is not escaped.
  $('vlog').tBodies[0].innerHTML = VLOG.map(([claim, value, source, how, result]) =>
    `<tr><th class="wrap">${esc(claim)}</th><td>${esc(value)}</td><td>${esc(source)}</td><td>${esc(how)}</td><td>${result}</td></tr>`
  ).join('');
  $('srcList').innerHTML = SRC.filter(s => s[2]).map(([n, title, url]) =>
    `<li id="s${n}"><span class="sn">[${n}]</span> <a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a><small class="source-review">${esc(SOURCE_REVIEW[n] || SOURCE_REVIEW_DEFAULT)}</small></li>`
  ).join('');
}
