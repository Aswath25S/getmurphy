// main.js: one entry point for every page. <body data-page="…"> picks what to render.
import {BASE, ORDER} from './data.js';
import {computeAll} from './model.js';
import {initTooltip} from './charts.js';
import {$, PAGE, renderChrome, renderPager, renderStaticValues, linkCitations} from './site.js';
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

// A deep link (e.g. #stress) is resolved before web fonts load and change the page height; re-align once they have.
if (location.hash) {
  document.fonts?.ready.then(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior: 'instant'}));
}
