// site.js: shared page chrome (header, footer, pager), helpers, and the fixed model values quoted in the copy.
import {C, ORDER, BASE, CURE, GM, DIM, VLOG, SRC, RISKS} from './data.js';
import {computeAll, computeCountry, weightedScores, baseWeights, fitAverages, money} from './model.js';
import {baseScreen, stage2Pool as screenPool} from './screen.js';
import {SLUG, COMPETITION} from './content.js';

export const $ = id => document.getElementById(id);
export const setK = (k, v) => document.querySelectorAll(`[data-k="${k}"]`).forEach(n => { n.textContent = v; });
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Relative path from the current page to the site root ("" on the home page, "../" one folder down).
export const ROOT = document.body.dataset.root || '';
export const PAGE = document.body.dataset.page;
export const href = path => ROOT + path;

// The framework, in reading order. n is the section number used in labels; w is the DIM key of its weight.
export const PAGES = [
  {id: 'approach', n: '01', nav: 'Approach', title: 'Approach', path: 'framework/approach.html'},
  {id: 'screen', n: '02', nav: 'Screen', title: 'Screen', path: 'framework/screen.html'},
  {id: 'market', n: '03', nav: 'Market', title: 'Market', path: 'framework/market.html', w: 'market'},
  {id: 'competition', n: '04', nav: 'Competition', title: 'Competition', path: 'framework/competition.html', w: 'competition'},
  {id: 'fit', n: '05', nav: 'Fit', title: 'Company fit', path: 'framework/fit.html', w: 'fit'},
  {id: 'financials', n: '06', nav: 'Financials', title: 'Financials', path: 'framework/financials.html', w: 'finance'},
  {id: 'risks', n: '07', nav: 'Risks', title: 'Risks', path: 'framework/risks.html', w: 'risk'},
  {id: 'scorecard', n: '08', nav: 'Scorecard', title: 'Scorecard', path: 'framework/scorecard.html'},
  {id: 'plan', n: '09', nav: 'Plan', title: 'Entry plan', path: 'framework/plan.html'},
  {id: 'sources', n: '10', nav: 'Sources', title: 'Method & sources', path: 'framework/sources.html'},
  {id: 'about', n: '', nav: 'About', title: 'About', path: 'framework/about.html'},
];
export const countryPath = code => `countries/${SLUG[code]}.html`;

/* ---------- header and footer ---------- */
export function renderChrome() {
  const active = {country: 'countries', screening: 'screen'}[PAGE] || PAGE;
  const link = (id, label, path) =>
    `<li><a href="${href(path)}"${id === active ? ' class="on" aria-current="page"' : ''}>${label}</a></li>`;
  const framework = PAGES.filter(p => !['sources', 'about'].includes(p.id));
  $('siteHeader').innerHTML =
    `<div class="g"><div class="in bar">`
    + `<a class="brand" href="${ROOT || './'}">Market Entry Case Study <small>Independent</small></a>`
    + `<a class="cta" href="${href('framework/financials.html')}"><span class="cta-l">Explore the model</span><span class="cta-s">Model</span></a>`
    + `</div></div>`
    + `<nav class="links g" aria-label="Pages"><ol class="in nav-ol">`
    + link('home', 'Overview', '')
    + framework.map(p => link(p.id, p.nav, p.path)).join('')
    + `<li class="sep" aria-hidden="true"></li>`
    + link('countries', 'Countries', 'countries/index.html')
    + link('sources', 'Sources', 'framework/sources.html')
    + link('about', 'About', 'framework/about.html')
    + `</ol></nav>`;

  // Keep the active link in view when the link row scrolls (small screens). Scroll the list, not the page.
  const ol = $('siteHeader').querySelector('ol'), on = ol.querySelector('a.on');
  if (on && ol.scrollWidth > ol.clientWidth) ol.scrollLeft = on.parentElement.offsetLeft - 16;

  $('siteFooter').innerHTML = `<div class="in"><span><b>Market Entry Case Study</b> · An independent case study written for a Founder's Associate application.</span>`
    + `<a href="${href('framework/screening.html')}">Full country screen ↗</a>`
    + `<span>Not affiliated with or endorsed by Murphy. Data checked against sources on 30–31 October 2026.</span></div>`;
}

// Previous / next links at the foot of each framework page.
export function renderPager() {
  const host = $('pager');
  if (!host) return;
  // Same order as the nav bar: the framework pages, then the country cases, sources and about.
  const page = id => PAGES.find(p => p.id === id);
  const order = [...PAGES.filter(p => !['sources', 'about'].includes(p.id)), {id: 'countries', n: '', title: 'Countries', path: 'countries/index.html'}, page('sources'), page('about')];
  const i = order.findIndex(p => p.id === PAGE);
  const prev = i > 0 ? order[i - 1] : {n: '', title: 'Overview', path: ''};
  const next = order[i + 1];
  const card = (p, dir) => `<a class="pg ${dir}" href="${href(p.path) || './'}"><span class="label">${dir === 'prev' ? '← Previous' : 'Next →'}</span>`
    + `<b>${p.n ? p.n + ' · ' : ''}${esc(p.title)}</b></a>`;
  host.innerHTML = card(prev, 'prev') + (next ? card(next, 'next') : '');
}

/* ---------- wide tables ---------- */
// Above any table too wide for the screen, show a short hint that it scrolls sideways.
export function markScrollables() {
  document.querySelectorAll('.tscroll').forEach(box => {
    let hint = box.previousElementSibling;
    if (!hint?.classList.contains('swipe')) {
      hint = document.createElement('p');
      hint.className = 'swipe';
      hint.setAttribute('aria-hidden', 'true');
      hint.textContent = 'Swipe the table sideways to see every column →';
      box.before(hint);
    }
    const update = () => { hint.hidden = box.scrollWidth <= box.clientWidth + 2; };
    update();
    addEventListener('resize', update);
  });
}

/* ---------- citations ---------- */
// Turn every plain-text "[n]" under root into a link to source n: the page's own list when it has one,
// otherwise the sources page.
export function linkCitations(root = $('main')) {
  const known = new Set(SRC.map(s => s[0]));
  const base = $('srcList') ? '' : href('framework/sources.html');
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    // Skip text that is already a link, the source list itself, and visually hidden text (no invisible tab stops).
    acceptNode: n => /\[\d+\]/.test(n.nodeValue) && !n.parentElement.closest('a, #srcList, .sr')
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
      a.href = `${base}#s${n}`;
      a.textContent = match;
      frag.append(a);
      last = at + match.length;
    });
    frag.append(node.nodeValue.slice(last));
    node.replaceWith(frag);
  });
}

/* ---------- fixed values: model inputs and base-case outputs quoted in the copy ---------- */
export function renderStaticValues() {
  setK('cure', Math.round(CURE * 100));
  setK('gm', Math.round(GM * 100));
  setK('fee', BASE.fee.toFixed(1));
  setK('share-base', String(BASE.share));
  setK('K', String(BASE.K));
  DIM.forEach(([k, , w]) => setK('w-' + k, w));

  const m = computeAll(BASE), scores = weightedScores(baseWeights()), fit = fitAverages();
  ORDER.forEach((c, j) => {
    setK('price-' + c, C[c].price.toFixed(2));
    setK('cost-' + c, C[c].cost.map(v => v.toFixed(1)).join(' / '));
    setK('pool-' + c, Math.round(m[c].pool));
    setK('be-' + c, m[c].be.toFixed(1));
    setK('cum-' + c, money(m[c].cum));
    setK('rev3-' + c, m[c].rev[2].toFixed(1));
    setK('score-' + c, scores.find(s => s.code === c).score.toFixed(2));
    setK('fit-' + c, fit[j].toFixed(1));
    setK('int-' + c, COMPETITION[c].intensity);
  });
  setK('be-PL-base', computeCountry(C.PL, BASE).be.toFixed(2));
  setK('be-PL-fee2', computeCountry(C.PL, {...BASE, fee: 2}).be.toFixed(2));
  setK('pool-ratio-PL-CO', (m.PL.pool / m.CO.pool).toFixed(2));
  setK('pool-ratio-PL-AT', (m.PL.pool / m.AT.pool).toFixed(2));
  setK('pool-share-AT-PL', Math.round(m.AT.pool / m.PL.pool * 100));
  setK('cum-ratio-PL-CO', (m.PL.cum / m.CO.cum).toFixed(2));
  const coStress = computeCountry({...C.CO, stress: 0.06}, BASE);
  setK('co-stress-base', (C.CO.stress * 100).toFixed(1));
  setK('co-stress-growth', ((coStress.pool / m.CO.pool - 1) * 100).toFixed(1));
  setK('co-stress-pool', coStress.pool.toFixed(1));
  setK('co-stress-pl-share', (coStress.pool / m.PL.pool * 100).toFixed(1));
  setK('pool-IN', screenPool('IN').toFixed(0));
  setK('n-src', SRC.length);
  setK('n-vlog', VLOG.length);
  setK('n-risks', RISKS.length);
  const screen = baseScreen();
  setK('n-screen', screen.stage1.survivors.length + screen.stage1.knockedOut.length);
  setK('n-stage1', screen.stage1.survivors.length);
  setK('n-ko', screen.stage1.knockedOut.length);
  setK('n-stage2', screen.stage2.length);
}
