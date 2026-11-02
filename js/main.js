// main.js: one entry point for every page. <body data-page="…"> picks what to render.
import {BASE, ORDER} from './data.js';
import {computeAll} from './model.js';
import {initTooltip} from './charts.js';
import {$, PAGE, renderChrome, renderPager, renderStaticValues, linkCitations, markScrollables} from './site.js';
import {
  renderVerdictBand, renderMarketTable, renderPoolChart, competitionCard, renderFitTable, renderHarveyLegend,
  renderRisks, initFinancials, initScorecard, buildPlan, nextCard, renderTriggers, renderMethod,
} from './sections.js';
import {renderScreenSummary, renderScreenThresholds} from './screen-sections.js';
import {renderCountryCards, renderCountry} from './country.js';

// The screen's logic is only needed on the screening page.
const screening = PAGE === 'screening' ? await import('./screening-main.js') : null;

// render: builds the page's content. live: wires interactive exhibits after the fixed values are in place.
const PAGE_INIT = {
  home: {render: () => renderVerdictBand($('verdictCells'))},
  approach: {},
  screen: {render: renderScreenSummary},
  screening: {render: () => screening.renderScreening(), live: () => screening.liveScreening()},
  market: {render: () => { renderMarketTable($('marketTable').tBodies[0]); renderPoolChart($('poolChart'), computeAll(BASE)); }},
  competition: {render: () => { $('compCards').innerHTML = ORDER.map(c => competitionCard(c)).join(''); }},
  fit: {render: () => { renderFitTable($('fitTable').tBodies[0]); renderHarveyLegend($('hvLegend')); }},
  financials: {live: initFinancials},
  risks: {render: () => renderRisks($('riskList'))},
  scorecard: {live: initScorecard},
  plan: {render: () => {
    buildPlan($('tlist'), $('phases'));
    $('sideCards').innerHTML = ORDER.filter(c => c !== 'PL').map(nextCard).join('');
    renderTriggers($('triggers'));
  }},
  sources: {render: renderMethod},
  countries: {render: () => renderCountryCards($('countryCards'))},
  country: {render: () => renderCountry(document.body.dataset.country, $('country'))},
};

const init = PAGE_INIT[PAGE] || {};
renderChrome();
initTooltip($('tip'));
init.render?.();
renderPager();
renderStaticValues();
renderScreenThresholds();
init.live?.();
linkCitations();

document.documentElement.classList.add('interactive');

// On the countries page, name the card being opened so it grows into the country page's top box (.country-hero).
// Names are cleared first: a page restored from the back/forward cache may still carry the last one.
if (PAGE === 'countries' && globalThis.window) {
  const page = url => new URL(url, location.href).pathname.replace(/(\/index)?\.html$/, '');
  addEventListener('pageswap', e => {
    const cards = [...document.querySelectorAll('a.ccard')];
    cards.forEach(a => { a.style.viewTransitionName = ''; });
    const to = e.viewTransition && e.activation?.entry?.url;
    const card = to && cards.find(a => page(a.href) === page(to));
    if (card) card.style.viewTransitionName = 'country-hero';
  });
}

// Arriving on a deep link (e.g. index.html#terms) jumps straight to it, with no smooth scroll from the top. It is
// re-aligned when the page is revealed (prerendered pages) and after web fonts change the page height.
// Smooth scrolling for in-page links is switched on only after that. (Skipped when pre-rendering at build time.)
// Vercel Web Analytics: one page view per page load on the deployed site. Skipped on this machine (localhost) so
// local runs and tests aren't counted; the script only exists once the site is deployed on Vercel.
if (globalThis.window && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  const insights = document.createElement('script');
  insights.defer = true;
  insights.src = '/_vercel/insights/script.js';
  document.head.append(insights);
}

if (globalThis.window) {
  markScrollables();
  const html = document.documentElement;
  const jumpToHash = () => {
    const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!target) return;
    const smooth = html.classList.contains('smooth');
    html.classList.remove('smooth');
    target.scrollIntoView({behavior: 'instant'});
    if (smooth) requestAnimationFrame(() => html.classList.add('smooth'));
  };
  jumpToHash();
  addEventListener('pagereveal', jumpToHash, {once: true});
  Promise.all([document.fonts?.ready, new Promise(r => (document.readyState === 'complete' ? r() : addEventListener('load', r, {once: true})))])
    .then(() => { jumpToHash(); requestAnimationFrame(() => html.classList.add('smooth')); });
}
