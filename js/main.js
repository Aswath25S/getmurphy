// main.js: wires sliders → model → DOM, renders the data-driven tables, plan tabs and header-nav highlighting.
import {C, ORDER, BASE, CURE, GM, FIT, RISKS, DIM, PH, VLOG, SRC} from './data.js';
import {computeAll, computeCountry, isBase, weightedScores, baseWeights, fitAverages, fmt, money} from './model.js';
import {barRows, harvey, initTooltip} from './charts.js';

const $ = id => document.getElementById(id);
const setK = (k, v) => document.querySelectorAll(`[data-k="${k}"]`).forEach(n => { n.textContent = v; });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const andList = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- fixed values: model inputs and base-case outputs quoted in the copy ---------- */
function renderStaticValues() {
  setK('cure', Math.round(CURE * 100));
  setK('gm', Math.round(GM * 100));
  ORDER.forEach(c => {
    setK('price-' + c, C[c].price.toFixed(1));
    setK('cost-' + c, C[c].cost.map(v => v.toFixed(1)).join(' / '));
  });
  DIM.forEach(([k, , w]) => setK('w-' + k, w));
  setK('score-PL', weightedScores(baseWeights()).find(s => s.code === 'PL').score.toFixed(2));
  setK('be-PL-base', computeCountry(C.PL, BASE).be.toFixed(1));
  setK('be-PL-fee2', computeCountry(C.PL, {...BASE, fee: 2}).be.toFixed(1));
}

/* ---------- Exhibits 3 and 6: financial model ---------- */
const sFee = $('sFee'), sK = $('sK'), sShare = $('sShare');

function setFinSliders({fee, K, share}) {
  sFee.value = fee; sK.value = K; sShare.value = share;
}

function renderFinancials() {
  const params = {fee: +sFee.value, K: +sK.value, share: +sShare.value};
  const kTxt = String(+params.K.toFixed(2));
  $('oFee').textContent = params.fee.toFixed(1) + '%';
  $('oK').textContent = kTxt + '×';
  $('oShare').textContent = params.share + '%';
  setK('fee', params.fee.toFixed(1));
  setK('K', kTxt);
  $('scen').lastElementChild.textContent = isBase(params) ? 'Base case' : 'Custom scenario';

  const m = computeAll(params);
  setK('pool-PL', Math.round(m.PL.pool));
  setK('be-PL', m.PL.be.toFixed(1));
  setK('cum-PL', money(m.PL.cum));

  const pools = ORDER.map(c => m[c].pool);
  barRows($('poolChart'), ORDER.map(c => ({
    key: c, label: C[c].name, v: m[c].pool, hi: c === 'PL',
    tip: () => `<b>${C[c].name}</b><br>Fee pool $${m[c].pool.toFixed(0)}M a year<br>Book $${(C[c].book / 1e9).toFixed(0)}bn · ${C[c].sig} · price index ${C[c].price.toFixed(1)}`,
  })), {min: 0, max: Math.max(...pools) * 1.05, show: v => money(v, 0)});

  const cums = ORDER.map(c => m[c].cum);
  barRows($('cumChart'), ORDER.map(c => ({
    key: c, label: C[c].name, v: m[c].cum, hi: c === 'PL',
    tip: () => `<b>${C[c].name}</b><br>Y1 ${fmt(m[c].con[0])} · Y2 ${fmt(m[c].con[1])} · Y3 ${fmt(m[c].con[2])} ($M)<br>Break-even share ${m[c].be.toFixed(1)}%`,
  })), {min: Math.min(0, ...cums) * 1.15, max: Math.max(0.5, ...cums) * 1.1, show: v => money(v, 1)});

  $('finTable').tBodies[0].innerHTML = ORDER.map(c => {
    const r = m[c], x = C[c];
    return `<tr${c === 'PL' ? ' class="hl"' : ''}><th>${x.name}</th><td class="n">${money(r.pool, 0)}</td>`
      + r.rev.map(v => `<td class="n">${fmt(v)}</td>`).join('')
      + `<td class="n">${x.cost.map(v => v.toFixed(1)).join(' / ')}</td><td class="n">${fmt(r.con[2])}</td><td class="n">${r.be.toFixed(1)}%</td></tr>`;
  }).join('');

  const positive = ORDER.filter(c => m[c].cum > 0).map(c => C[c].name);
  const leader = ORDER.slice().sort((a, b) => m[b].cum - m[a].cum)[0];
  $('finNote').textContent = positive.length
    ? `${C[leader].name} leads. ${andList(positive)} ${positive.length > 1 ? 'are' : 'is'} positive over 3 years.`
    : 'No market is positive over 3 years at these settings.';
}

/* ---------- Exhibit 5: Harvey balls ---------- */
function renderFit() {
  const avg = fitAverages();
  $('fitTable').tBodies[0].innerHTML = FIT.map(([dim, vals, notes]) =>
    `<tr><th>${esc(dim)}</th>${vals.map((v, i) => `<td><span class="hb">${harvey(v)}<span><span class="sr">${v} of 4. </span>${esc(notes[i])}</span></span></td>`).join('')}</tr>`
  ).join('') + `<tr class="hl"><th>Average (of 4)</th>${avg.map(a => `<td><b>${a.toFixed(1)}</b></td>`).join('')}</tr>`;
  $('hvLegend').innerHTML = ['None', 'Weak', 'Partial', 'Strong', 'Full']
    .map((name, v) => `<span class="hb">${harvey(v)}${name}</span>`).join('');
}

/* ---------- Exhibit 7: risks ---------- */
function renderRisks() {
  const sev = s => `<span class="chip ${s === 'High' ? 'no' : s === 'Med' ? 'wait' : 'ok'}">${s}</span>`;
  $('riskList').innerHTML = RISKS.map(([country, title, body, likelihood, impact]) =>
    `<div class="risk"><div class="ctry">${esc(country)}</div><div class="what"><b>${esc(title)}</b><span>${esc(body)}</span></div>`
    + `<div class="lv"><div>Likelihood ${sev(likelihood)}</div><div>Impact ${sev(impact)}</div></div></div>`
  ).join('');
}

/* ---------- Exhibit 8: scorecard ---------- */
function buildScoreTable() {
  $('scoreTable').tBodies[0].innerHTML = DIM.map(([k, label, , scores]) =>
    `<tr><th>${esc(label)}</th><td class="n"><span class="wcell"><input type="range" id="w-${k}" min="0" max="50" step="5" aria-label="Weight for ${esc(label)}"><output id="ow-${k}" for="w-${k}"></output></span></td>`
    + scores.map(s => `<td class="n">${s}</td>`).join('') + '</tr>'
  ).join('') + `<tr class="hl"><th>Weighted score</th><td></td>${ORDER.map(c => `<td class="n"><b id="tot-${c}"></b></td>`).join('')}</tr>`;
}

function setWeights(ws) {
  DIM.forEach(([k], i) => { $('w-' + k).value = ws[i]; });
}

function renderScorecard() {
  const ws = DIM.map(([k]) => +$('w-' + k).value);
  const sum = ws.reduce((a, b) => a + b, 0);
  DIM.forEach(([k], i) => { $('ow-' + k).textContent = (sum ? Math.round(ws[i] / sum * 100) : 0) + '%'; });

  const ranked = weightedScores(ws);
  ranked.forEach(r => { $('tot-' + r.code).textContent = r.score.toFixed(2); });
  barRows($('rankChart'), ranked.map((r, i) => ({
    key: r.code, rank: i + 1, label: C[r.code].name, v: r.score, hi: r.code === 'PL',
    tip: () => `<b>${C[r.code].name}</b><br>Weighted score ${r.score.toFixed(2)} of 5`,
  })), {min: 0, max: 5, show: v => v.toFixed(2)});

  const [first, second] = ranked;
  $('rankNote').textContent = sum
    ? `${C[first.code].name} ranks first, ${(first.score - second.score).toFixed(2)} points ahead of ${C[second.code].name}.`
    : 'Set at least one weight above zero to rank the markets.';
}

/* ---------- Exhibit 9: plan tabs ---------- */
function buildPlan() {
  $('tlist').innerHTML = PH.map(([when, name], i) =>
    `<li role="presentation"><button type="button" role="tab" id="tab-${i}" aria-controls="ph-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><small>${esc(when)}</small>${esc(name)}</button></li>`
  ).join('');
  $('phases').innerHTML = PH.map(([when, name, title, rows], i) =>
    `<div class="app phase" role="tabpanel" id="ph-${i}" aria-labelledby="tab-${i}"${i ? ' hidden' : ''}>`
    + `<div class="app-h"><b>${esc(name)}: ${esc(title)}</b><span class="rt">${esc(when)}</span></div>`
    + `<div class="app-b">${rows.map(([k, v]) => `<div class="prow"><span>${esc(k)}</span><span>${esc(v)}</span></div>`).join('')}</div></div>`
  ).join('');

  const tabs = [...$('tlist').querySelectorAll('[role="tab"]')];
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

/* ---------- Method: verification log and sources ---------- */
function renderMethod() {
  // The last column holds the status chip markup from data.js, so it is not escaped.
  $('vlog').tBodies[0].innerHTML = VLOG.map(([claim, value, source, how, result]) =>
    `<tr><th class="wrap">${esc(claim)}</th><td>${esc(value)}</td><td>${esc(source)}</td><td>${esc(how)}</td><td>${result}</td></tr>`
  ).join('');
  $('srcList').innerHTML = SRC.filter(s => s[2]).map(([n, title, url]) =>
    `<li id="s${n}"><span class="sn">[${n}]</span> <a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)}</a></li>`
  ).join('');
}

// Turn every plain-text "[n]" in the page body into a link to source n in the list.
function linkCitations() {
  const known = new Set(SRC.map(s => s[0]));
  const walker = document.createTreeWalker($('main'), NodeFilter.SHOW_TEXT, {
    acceptNode: n => /\[\d+\]/.test(n.nodeValue) && !n.parentElement.closest('a, #srcList')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    const frag = document.createDocumentFragment();
    let last = 0;
    node.nodeValue.replace(/\[(\d+)\]/g, (match, n, at) => {
      frag.append(node.nodeValue.slice(last, at));
      if (!known.has(n)) console.warn(`Citation [${n}] has no matching source`);
      const a = document.createElement('a');
      a.className = 'cite';
      a.href = '#s' + n;
      a.textContent = match;
      frag.append(a);
      last = at + match.length;
    });
    frag.append(node.nodeValue.slice(last));
    node.replaceWith(frag);
  });
}

/* ---------- header nav highlighting ---------- */
function watchSections() {
  const links = [...document.querySelectorAll('.nav-ol a')];
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    // On small screens the link row scrolls; keep the active link in view by scrolling the list, not the page.
    document.querySelectorAll('.nav-ol').forEach(ol => {
      const a = ol.querySelector('a.on');
      if (a && ol.scrollWidth > ol.clientWidth && ol.offsetParent) {
        ol.scrollTo({left: a.parentElement.offsetLeft - 16, behavior: reducedMotion.matches ? 'auto' : 'smooth'});
      }
    });
  }), {rootMargin: '-35% 0px -55% 0px'});
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
}

/* ---------- boot ---------- */
initTooltip($('tip'));
renderStaticValues();
renderFit();
renderRisks();
buildScoreTable();
buildPlan();
renderMethod();
linkCitations();

setFinSliders(BASE);
[sFee, sK, sShare].forEach(s => s.addEventListener('input', renderFinancials));
$('resetFin').addEventListener('click', () => { setFinSliders(BASE); renderFinancials(); });
renderFinancials();

setWeights(baseWeights());
DIM.forEach(([k]) => $('w-' + k).addEventListener('input', renderScorecard));
$('resetW').addEventListener('click', () => { setWeights(baseWeights()); renderScorecard(); });
renderScorecard();

watchSections();
