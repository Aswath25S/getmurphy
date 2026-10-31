// screening-main.js: wires the screen data and logic into framework/screening.html.
import {SCREEN_DETAIL, BASE as MODEL_BASE, CURE, VLOG, SRC} from './data.js';
import {
  BASE_SCREEN, REGIONS, STAGE2_SOURCES, record, listReasons, householdDebt, priceIndex, abilityOf,
  runScreen, thresholdToEnter, describeChange,
} from './screen.js';
import {renderScreenTable} from './screen-sections.js';
import {scenarioControls, readScenario} from './scenario.js';
import {barRows, harvey, attachTip} from './charts.js';
import {$, setK, esc, linkCitations, reducedMotion} from './site.js';

const BASE = runScreen(BASE_SCREEN);
const S1 = Object.fromEntries(BASE.stage1.ranked.map(s => [s.code, s]));
const KO = Object.fromEntries(BASE.stage1.knockedOut.map(k => [k.code, k.ko]));
const S2 = Object.fromEntries(BASE.stage2.map(s => [s.code, s]));
const PARTS = [['language', 'Language'], ['rules', 'Rules'], ['client', 'Client'], ['neighbour', 'Neighbour']];
const OVERRIDES = ['AT', 'IE', 'DK', 'FI'];
const CHECK = '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.5l2.5 2.5L11 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const nameOf = c => record(c).name;
const andList = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];
const yearOf = r => +((r.nplDate || '').match(/\d{4}/) || [0])[0];
// Data points from 2023 or earlier are flagged as old.
const flag = text => `<span class="flag">${text}</span>`;
const oldFlag = r => (yearOf(r) && yearOf(r) <= 2023 ? flag('old') : '');
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const scrollOpts = () => ({behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start'});

const KO_TEXT = {
  K1: r => (householdDebt(r) == null ? 'No household-debt figure' : `Household debt $${Math.round(householdDebt(r))}bn`),
  K2: r => `NPL ${r.bankNPL.toFixed(1)}%`,
  K3: () => 'No language, client or neighbour',
};
const after2 = c => {
  const s = S2[c];
  if (!s) return '';
  const cls = s.result === 'Shortlisted' ? 'ok' : s.result === 'Runner-up' ? 'wait' : 'mute';
  return `<span class="chip ${cls}">${s.result}</span> <small class="inl">#${s.rank} of ${BASE.stage2.length}</small>`;
};
const stage1Chip = c => (KO[c]
  ? `<span class="chip no">${KO[c]}</span> <small class="inl">${KO_TEXT[KO[c]](record(c))}</small>`
  : S1[c].rank <= BASE_SCREEN.topN ? '<span class="chip ok">To stage 2</span>' : '<span class="chip mute">Cut</span>');

function tipHtml(c) {
  const r = record(c), debt = householdDebt(r);
  const outcome = KO[c] ? `Knocked out (${KO[c]}): ${KO_TEXT[KO[c]](r)}`
    : S2[c] ? `Stage 1 rank ${S1[c].rank}; after stage 2: ${S2[c].result}, #${S2[c].rank} of ${BASE.stage2.length}`
      : `Stage 1 rank ${S1[c].rank}: cut`;
  return `<b>${esc(r.name)}</b><br>Household debt ${debt == null ? 'n/a' : '$' + debt.toFixed(0) + 'bn'}`
    + ` · NPL ${r.bankNPL == null ? 'n/a' : r.bankNPL.toFixed(1) + '% (' + esc(r.nplDate) + ')'}`
    + `<br>Price index ${priceIndex(r).toFixed(2)} · ability ${abilityOf(r)} of 8<br>${outcome}`;
}

/* ---------- Overview: KPIs and Exhibit S1 ---------- */
function renderOverview() {
  const kos = BASE.stage1.knockedOut, count = k => kos.filter(x => x.ko === k).length;
  setK('n-long', SCREEN_DETAIL.length);
  setK('n-ko', kos.length);
  setK('n-top', BASE.stage2.length);
  setK('n-short', BASE.shortlist.length);
  setK('short-names', andList(BASE.shortlist.map(nameOf)));
  setK('runner-up', nameOf(BASE.runnerUp));
  const step = (href, i, b, span, end) => `<a class="step${end ? ' end' : ''}" href="${href}"><i>${i}</i><b>${b}</b><span>${span}</span></a>`;
  $('funnel').innerHTML =
    step('#longlist', 'Long list', `${SCREEN_DETAIL.length} countries`, 'Next to a live Murphy market or a client\'s footprint, plus large emerging markets')
    + step('#knockouts', 'Knock-outs', `${BASE.stage1.survivors.length} remain`, `Out: ${count('K2')} with bank NPL under 1%, ${count('K1')} below the debt floor or missing debt data, ${count('K3')} with no way in`)
    + step('#stage1', 'Stage 1', `Top ${BASE_SCREEN.topN}`, 'Ranked half on attractiveness and half on ability to win')
    + step('#stage2', 'Stage 2', `${BASE.shortlist.length} shortlisted`, 'Re-tested on national consumer-credit data', true);
}

/* ---------- Exhibit S2: long list ---------- */
const MARKERS = {
  neighbour: ['mk-neighbour', 'Borders a live Murphy market'],
  client: ['mk-client', 'A Murphy client lends here'],
  large: ['mk-large', 'Large market worth testing'],
};
function renderLongList() {
  $('longList').innerHTML = REGIONS.map(([region, codes]) =>
    `<div class="region"><span class="label">${region}</span><div class="chips">`
    + codes.map(c => {
      const reasons = listReasons(record(c));
      return `<button type="button" class="cchip" data-code="${c}">`
        + reasons.map(k => `<span class="mk ${MARKERS[k][0]}" aria-hidden="true"></span>`).join('')
        + `${esc(nameOf(c))}<span class="sr">: ${reasons.map(k => MARKERS[k][1].toLowerCase()).join('; ')}</span></button>`;
    }).join('') + '</div></div>'
  ).join('');
  $('listLegend').innerHTML = Object.values(MARKERS).map(([cls, text]) => `<span><span class="mk ${cls}" aria-hidden="true"></span>${text}</span>`).join('');
  $('longList').querySelectorAll('.cchip').forEach(b => {
    attachTip(b, () => tipHtml(b.dataset.code));
    b.addEventListener('click', () => openDrill(b.dataset.code, b));
  });
}

/* ---------- Exhibit S3: knock-outs ---------- */
function renderKnockouts() {
  const kos = BASE.stage1.knockedOut.map(k => record(k.code));
  const byKo = k => kos.filter(r => KO[r.code] === k);
  const rows = (list, val) => list.map(r => `<div class="ko-row"><span>${esc(r.name)}</span><span>${val(r)}</span></div>`).join('');
  const card = (label, rule, list, val) => `<div class="ex ko-card"><div class="ex-h"><span class="label">${label}</span><span class="ex-t">${rule}</span></div>`
    + `<div>${rows(list, val)}</div><p class="note">${list.length} ${list.length === 1 ? 'country' : 'countries'} removed</p></div>`;
  $('koCards').innerHTML =
    card('K1 · Debt floor or missing data', `Household debt under $${BASE_SCREEN.minDebt}bn`, byKo('K1'),
      r => (householdDebt(r) == null ? `No IMF figure; GDP $${Math.round(r.gdpUSDm / 1000)}bn [56]` : `$${Math.round(householdDebt(r))}bn [55][56]`))
    + card('K2 · Too little goes unpaid', `Bank NPL under ${BASE_SCREEN.minNPL.toFixed(1)}% [58]`,
      byKo('K2').sort((a, b) => a.bankNPL - b.bankNPL), r => `${r.bankNPL.toFixed(1)}% · ${esc(r.nplDate)}${oldFlag(r)}`)
    + card('K3 · No way in', 'No language, no client and no neighbouring live market', byKo('K3'),
      r => `${r.ability.language[0] + r.ability.client[0] + r.ability.neighbour[0]} points on all three`);
}

/* ---------- Exhibit S4: sortable stage-1 table ---------- */
const KO_ORDER = {K2: 1, K1: 2, K3: 3};
const COLS = [
  {key: 'name', label: 'Country', val: r => r.name, cell: r => `<th scope="row"><button type="button" class="rowbtn">${esc(r.name)}</button></th>`},
  {key: 'pct', label: 'Household debt, % GDP', num: true, val: r => r.hhDebtPctGDP, cell: r => `<td class="n">${r.hhDebtPctGDP == null ? '—' : r.hhDebtPctGDP.toFixed(2) + '%'}<small>${esc(r.hhDebtDate)} ${r.hhDebtSource}</small></td>`},
  {key: 'debt', label: 'Household debt, $bn', num: true, val: householdDebt, show: v => Math.round(v).toLocaleString('en-US')},
  {key: 'npl', label: 'Bank NPL', num: true, val: r => r.bankNPL,
    cell: r => `<td class="n">${r.bankNPL == null ? '—' : r.bankNPL.toFixed(1) + '%'}<small>${esc(r.nplDate)} ${r.nplSource}${oldFlag(r)}</small></td>`},
  {key: 'price', label: 'Price index', num: true, val: priceIndex, show: v => v.toFixed(2)},
  ...PARTS.map(([k, label]) => ({key: k, label, num: true, val: r => r.ability[k][0],
    cell: r => `<td class="n hv" data-part="${k}"><span class="hb">${harvey(r.ability[k][0] * 2)}<span class="sr">${r.ability[k][0]} points: ${esc(r.ability[k][1])}</span></span></td>`})),
  {key: 'ability', label: 'Ability, of 8', num: true, val: abilityOf, show: v => String(v)},
  {key: 'score', label: 'Score', num: true, val: r => S1[r.code]?.score ?? null, show: v => `<b>${v.toFixed(2)}</b>`},
  {key: 's1', label: 'Stage 1', val: r => (KO[r.code] ? 100 + KO_ORDER[KO[r.code]] : S1[r.code].rank), cell: r => `<td>${stage1Chip(r.code)}</td>`},
  {key: 's2', label: 'After stage 2', val: r => S2[r.code]?.rank ?? null, cell: r => `<td>${after2(r.code)}</td>`},
];
const sortState = {key: 's1', dir: 1};

function defaultOrder(a, b) {
  const ka = KO[a.code], kb = KO[b.code];
  if (!ka && !kb) return S1[a.code].rank - S1[b.code].rank;
  if (!ka || !kb) return ka ? 1 : -1;
  return KO_ORDER[ka] - KO_ORDER[kb] || (a.bankNPL ?? 0) - (b.bankNPL ?? 0);
}

function renderStage1Table() {
  const col = COLS.find(c => c.key === sortState.key);
  const rows = [...SCREEN_DETAIL].sort((a, b) => {
    if (col.key === 's1') return sortState.dir * defaultOrder(a, b);
    const va = col.val(a), vb = col.val(b);
    if (va == null || vb == null) return va == null ? (vb == null ? 0 : 1) : -1;  // blanks always last
    return sortState.dir * (typeof va === 'string' ? va.localeCompare(vb) : va - vb);
  });
  $('s1Table').tHead.innerHTML = '<tr>' + COLS.map(c => {
    const sorted = c.key === sortState.key;
    return `<th${c.num ? ' class="n"' : ''} aria-sort="${sorted ? (sortState.dir > 0 ? 'ascending' : 'descending') : 'none'}">`
      + `<button type="button" class="sort" data-key="${c.key}">${c.label}</button></th>`;
  }).join('') + '</tr>';
  const open = $('drill').dataset.code;
  $('s1Table').tBodies[0].innerHTML = rows.map(r => `<tr data-code="${r.code}"${KO[r.code] ? ' class="ko"' : ''}${r.code === open ? ' aria-current="true"' : ''}>`
    + COLS.map(c => c.cell ? c.cell(r) : `<td class="n">${c.val(r) == null ? '—' : c.show(c.val(r))}</td>`).join('') + '</tr>').join('');
  linkCitations($('s1Table').tBodies[0]);  // rows are rebuilt on every sort
  $('s1Table').querySelectorAll('td.hv').forEach(td => {
    const r = record(td.parentElement.dataset.code), k = td.dataset.part;
    attachTip(td, () => `<b>${esc(r.name)} · ${PARTS.find(p => p[0] === k)[1]}</b><br>${r.ability[k][0]} of 2: ${esc(r.ability[k][1])}`);
  });
}

function wireStage1Table() {
  renderStage1Table();
  $('s1Table').tHead.addEventListener('click', e => {
    const b = e.target.closest('button.sort');
    if (!b) return;
    sortState.dir = sortState.key === b.dataset.key ? -sortState.dir : 1;
    sortState.key = b.dataset.key;
    renderStage1Table();
    $('s1Table').querySelector(`button.sort[data-key="${b.dataset.key}"]`).focus();
  });
  $('s1Table').tBodies[0].addEventListener('click', e => {
    const tr = e.target.closest('tr[data-code]');
    if (tr && !e.target.closest('a')) openDrill(tr.dataset.code, tr.querySelector('.rowbtn'));
  });
  $('hvLegend').innerHTML = [0, 1, 2].map(p => `<span class="hb">${harvey(p * 2)}${p} ${p === 1 ? 'point' : 'points'}</span>`).join('');
}

/* ---------- Drill-down (section 4.5) ---------- */
let drillOrigin = null;

function openDrill(code, origin) {
  const r = record(code), d = $('drill'), s = S1[code], debt = householdDebt(r), price = priceIndex(r);
  const capped = Math.sqrt(r.gdpPerCapitaUSD / record('PL').gdpPerCapitaUSD) > 1.5;
  const steps = [
    debt == null
      ? `No IMF household-debt figure; GDP is ${money(r.gdpUSDm)}M [56]`
      : `${r.hhDebtPctGDP.toFixed(2)}% (${esc(r.hhDebtDate)}) × ${money(r.gdpUSDm)}M GDP = <b>$${debt.toFixed(1)}bn</b> household-debt proxy [55][56]`,
    r.bankNPL == null ? 'No bank NPL figure' : `× <b>${r.bankNPL.toFixed(1)}%</b> bank NPL (${esc(r.nplDate)}) ${r.nplSource}${oldFlag(r)}`,
    `× price index <b>${price.toFixed(2)}</b> = √(${money(r.gdpPerCapitaUSD)} ÷ ${money(record('PL').gdpPerCapitaUSD)} GDP per capita)${capped ? ', capped at 1.5' : ''} [57]`,
  ];
  if (s) steps.push(`→ attractiveness <b>${s.attractiveness.toFixed(2)}</b> (log-scaled across the ${BASE.stage1.survivors.length} survivors)`);
  const ability = `<dl class="parts">${PARTS.map(([k, label]) => `<div><dt>${label}</dt><dd><b>${r.ability[k][0]}</b> · ${esc(r.ability[k][1])}</dd></div>`).join('')}</dl>`;
  const result = s
    ? `Stage-1 score ${BASE_SCREEN.wA} × ${s.attractiveness.toFixed(2)} + ${1 - BASE_SCREEN.wA} × ${s.ability}/8 = <b>${s.score.toFixed(2)}</b>, rank <b>${s.rank} of ${BASE.stage1.survivors.length}</b>: ${s.rank <= BASE_SCREEN.topN ? 'goes to stage 2' : 'cut'}`
    : `Knocked out by <b>${KO[code]}</b>: ${esc(KO_TEXT[KO[code]](r))}`;
  let html = `<div class="drill-h"><div class="ex-h"><span class="label">Country calculation</span><h3 id="drill-t">${esc(r.name)}</h3></div>`
    + `<button type="button" class="btn" id="drillClose">Close <span aria-hidden="true">✕</span></button></div>`
    + `<div class="drill-b"><div><span class="sub-t">Stage 1</span><ol class="calc">${steps.map(x => `<li>${x}</li>`).join('')}</ol>`
    + `<p class="calc-a">Ability to win: ${PARTS.map(([k]) => r.ability[k][0]).join(' + ')} = <b>${abilityOf(r)} of 8</b></p>${ability}<p class="calc-r">${result}</p></div>`;
  if (r.stage2) {
    const x = r.stage2, computed = S2[code], [bookSrc, sigSrc] = STAGE2_SOURCES[code];
    html += `<div><span class="sub-t">Stage 2</span><dl class="parts">`
      + `<div><dt>Consumer book</dt><dd><b>$${x.bookUSDbn.toFixed(1)}bn</b> ${bookSrc}</dd></div>`
      + `<div><dt>Delinquency signal</dt><dd><b>${(x.signal * 100).toFixed(1)}%</b> · ${esc(x.signalLabel.replace(/\s*\(proxy\)/, ''))} ${sigSrc}${x.proxy ? flag('proxy') : ''}</dd></div>`
      + `<div><dt>Price index</dt><dd><b>${x.price.toFixed(6)}</b></dd></div>`
      + `<div><dt>Fee pool</dt><dd><b>$${computed.feePoolUSDm.toFixed(1)}M</b> a year (book × signal × ${MODEL_BASE.K} × ${Math.round(CURE * 100)}% × ${MODEL_BASE.fee}% × price)</dd></div>`
      + `<div><dt>Stage-2 score</dt><dd><b>${computed.score.toFixed(2)}</b>, rank ${computed.rank} of ${BASE.stage2.length}</dd></div>`
      + `<div><dt>Result</dt><dd>${after2(code)}</dd></div></dl></div>`;
  }
  d.innerHTML = html + '</div>';
  d.dataset.code = code;
  d.hidden = false;
  linkCitations(d);
  $('s1Table').querySelectorAll('tr[aria-current]').forEach(t => t.removeAttribute('aria-current'));
  $('s1Table').querySelector(`tr[data-code="${code}"]`)?.setAttribute('aria-current', 'true');
  drillOrigin = origin || null;
  $('drillClose').addEventListener('click', closeDrill);
  d.focus({preventScroll: true});
  d.scrollIntoView(scrollOpts());
}

function closeDrill() {
  const d = $('drill');
  if (d.hidden) return;
  d.hidden = true;
  delete d.dataset.code;
  $('s1Table').querySelectorAll('tr[aria-current]').forEach(t => t.removeAttribute('aria-current'));
  if (drillOrigin && document.contains(drillOrigin)) drillOrigin.focus();
  drillOrigin = null;
}

/* ---------- Exhibit S5: stage-1 bars with the cut line ---------- */
function renderStage1Bars() {
  const host = $('s1Bars');
  barRows(host, BASE.stage1.ranked.map(s => ({
    key: s.code, rank: s.rank, label: s.name, v: s.score, hi: BASE.shortlist.includes(s.code),
    tip: () => `<b>${esc(s.name)}</b><br>Attractiveness ${s.attractiveness.toFixed(2)} · ability ${s.ability} of 8<br>Stage-1 score ${s.score.toFixed(2)}`,
  })), {min: 0, max: 1, show: v => v.toFixed(2)});
  const cut = document.createElement('div');
  cut.className = 'cutline';
  cut.innerHTML = `<span>Top ${BASE_SCREEN.topN} go to stage 2</span>`;
  host.children[BASE_SCREEN.topN - 1].after(cut);
}

/* ---------- Exhibit S6 (stage-1 rank column) and S7: slope chart ---------- */
function renderStage2() {
  renderScreenTable($('fullScreenStage2'), {withStage1: true});
  const rows = BASE.stage2, W = 560, top = 52, gap = 34, xL = 170, xR = 390, H = top + gap * (rows.length - 1) + 24;
  const y = n => top + (n - 1) * gap;
  const line = r => {
    const hi = BASE.shortlist.includes(r.code) ? ' hi' : '';
    return `<g class="sl${hi}"><line class="ln${hi}" x1="${xL}" y1="${y(r.stage1Rank)}" x2="${xR}" y2="${y(r.rank)}"/>`
      + `<circle class="${hi.trim()}" cx="${xL}" cy="${y(r.stage1Rank)}" r="4"/><circle class="${hi.trim()}" cx="${xR}" cy="${y(r.rank)}" r="4"/>`
      + `<text class="${hi.trim()}" x="${xL - 12}" y="${y(r.stage1Rank) + 4}" text-anchor="end">${esc(r.name)} ${r.stage1Rank}</text>`
      + `<text class="${hi.trim()}" x="${xR + 12}" y="${y(r.rank) + 4}">${r.rank} ${esc(r.name)}</text></g>`;
  };
  const order = [...rows].sort((a, b) => BASE.shortlist.includes(a.code) - BASE.shortlist.includes(b.code));  // final four drawn on top
  const moves = rows.map(r => `${r.name} ${r.stage1Rank} to ${r.rank}`).join(', ');
  $('slope').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Rank in stage 1 and stage 2: ${moves}.">`
    + `<text class="ax" x="${xL}" y="22" text-anchor="middle">Stage 1 rank</text><text class="ax" x="${xR}" y="22" text-anchor="middle">Stage 2 rank</text>`
    + order.map(line).join('') + '</svg>';
}

/* ---------- Exhibit S8: stress test ---------- */
function initStress() {
  const base = {wA: BASE_SCREEN.wA * 100, minDebt: BASE_SCREEN.minDebt, minNPL: BASE_SCREEN.minNPL,
    ...Object.fromEntries(OVERRIDES.map(c => [c, +(record(c).stage2.signal * 100).toFixed(1)]))};
  const inputs = {wA: $('sW'), minDebt: $('sDebt'), minNPL: $('sNPL'), ...Object.fromEntries(OVERRIDES.map(c => [c, $('o' + c)]))};
  const fmt = {wA: v => v + '%', minDebt: v => '$' + v + 'bn', minNPL: v => v.toFixed(1) + '%'};
  const set = vals => Object.entries(vals).forEach(([k, v]) => { inputs[k].value = v; });

  function render() {
    const v = Object.fromEntries(Object.entries(inputs).map(([k, el]) => [k, +el.value]));
    Object.entries(inputs).forEach(([k, el]) => { $(el.id + 'Out').textContent = (fmt[k] || (x => x.toFixed(1) + '%'))(v[k]); });
    const custom = Object.keys(base).some(k => Math.abs(v[k] - base[k]) > 1e-9);
    $('scrScen').lastElementChild.textContent = custom ? 'Custom scenario' : 'Base case';
    const r = runScreen({wA: v.wA / 100, minDebt: v.minDebt, minNPL: v.minNPL,
      signalOverrides: Object.fromEntries(OVERRIDES.map(c => [c, v[c] / 100]))});
    $('scrShort').innerHTML = r.shortlist.map(c => `<span class="chip ok">${CHECK}${esc(nameOf(c))}</span>`).join('')
      + (r.runnerUp ? `<span class="chip wait">Runner-up: ${esc(nameOf(r.runnerUp))}</span>` : '');
    $('scrChange').textContent = custom ? describeChange(BASE.shortlist, r.shortlist) : 'Base case: the shortlist in the main case.';
    const notes = [`${r.stage1.knockedOut.length} knocked out, ${r.stage1.survivors.length} scored, ${r.stage2.length} re-tested in stage 2.`];
    if (r.excluded.length) {
      const n = r.excluded.map(nameOf);
      notes.push(`${andList(n)} ${n.length > 1 ? 'reach' : 'reaches'} the top ${BASE_SCREEN.topN} in stage 1 but ${n.length > 1 ? 'have' : 'has'} no national consumer-credit data gathered, so ${n.length > 1 ? 'they stay' : 'it stays'} off the shortlist.`);
    }
    $('scrNote').textContent = notes.join(' ');
    barRows($('scrBars'), r.stage2.map(s => ({
      key: s.code, rank: s.rank, label: s.name, v: s.score, hi: BASE.shortlist.includes(s.code),
      tip: () => `<b>${esc(s.name)}</b><br>Fee pool $${s.feePoolUSDm.toFixed(0)}M · ability ${s.ability} of 8<br>Stage-2 score ${s.score.toFixed(2)} · ${s.result}`,
    })), {min: 0, max: 1, show: x => x.toFixed(2)});
  }

  const values = () => Object.fromEntries(Object.entries(inputs).map(([k, el]) => [k, +el.value]));
  const updateURL = scenarioControls($('screenActions'), 'screen', values, base);
  set(readScenario('screen', base, inputs));
  Object.values(inputs).forEach(el => el.addEventListener('input', () => { render(); updateURL(); }));
  $('resetScr').addEventListener('click', () => { set(base); render(); updateURL(); });
  render();
}

/* ---------- Exhibit S9: break points ---------- */
function renderBreaks() {
  const p = c => { const v = thresholdToEnter(c); return v == null ? 'not reachable' : '~' + (v * 100).toFixed(2) + '%'; };
  const rows = [
    ['Attractiveness weight 30%', describeChange(BASE.shortlist, runScreen({wA: 0.3}).shortlist).replace(/\.$/, '')],
    [`Austria's consumer delinquency below ${p('AT')}`, 'Austria drops out'],
    [`Ireland's above ${p('IE')}`, 'Ireland enters'],
    [`Finland ${p('FI')} · Denmark ${p('DK')} · India ${p('IN')}`, 'Each would enter'],
    [`Greece above ${p('GR')}`, 'Greece enters; well above the base-case signal'],
  ];
  $('breaks').tBodies[0].innerHTML = rows.map(([a, b]) => `<tr><th class="wrap">${a}</th><td>${b}</td></tr>`).join('');
}

/* ---------- Method: screen verification log and this page's sources ---------- */
const LOG_PREFIXES = ['Screen', 'Stage-2', 'Austria', 'Denmark', 'EUR', 'Price index', 'India'];
function renderMethod() {
  $('screenLog').tBodies[0].innerHTML = VLOG.filter(r => LOG_PREFIXES.some(p => r[0].startsWith(p))).map(([claim, value, source, how, result]) =>
    `<tr><th class="wrap">${esc(claim)}</th><td>${esc(value)}</td><td>${esc(source)}</td><td>${esc(how)}</td><td>${result}</td></tr>`
  ).join('');
}

// Only the sources this page cites, keeping their global numbers. Run once every exhibit is in place.
function renderSources() {
  const text = $('main').textContent, cited = new Set();  // textContent includes the collapsed log
  for (const m of text.matchAll(/\[(\d+)\](?:–\[(\d+)\])?/g)) {
    for (let n = +m[1]; n <= +(m[2] || m[1]); n++) cited.add(String(n));
  }
  // Citations that only appear in the drill-down, which is empty until a country is opened.
  SCREEN_DETAIL.forEach(r => {
    [r.nplSource, ...(r.stage2 ? STAGE2_SOURCES[r.code] : [])].forEach(s => s.match(/\d+/g).forEach(n => cited.add(n)));
  });
  $('srcList').innerHTML = SRC.filter(([n]) => cited.has(n)).map(([n, title, url]) =>
    `<li id="s${n}"><span class="sn">[${n}]</span> <a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a>`
    + ` <a class="more-src" href="sources.html#s${n}">in the full list</a></li>`).join('');
}

/* ---------- in-page nav highlighting ---------- */
function watchSections() {
  const links = [...document.querySelectorAll('.subnav a[href^="#"]')], ol = document.querySelector('.subnav ol');
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    const on = ol.querySelector('a.on');
    if (on && ol.scrollWidth > ol.clientWidth) ol.scrollTo({left: on.parentElement.offsetLeft - 16, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
  }), {rootMargin: '-35% 0px -55% 0px'});
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
}

export function renderScreening() {
  renderOverview();
  renderLongList();
  renderKnockouts();
  wireStage1Table();
  renderStage1Bars();
  renderStage2();
  renderBreaks();
  renderMethod();
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrill(); });
}

export function liveScreening() {
  initStress();
  renderSources();
  watchSections();
}
