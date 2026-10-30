// main.js: one entry point for every page. <body data-page="…"> picks what to render.
import {BASE} from './data.js';
import {computeAll} from './model.js';
import {initTooltip} from './charts.js';
import {COMPETITION} from './content.js';
import {$, PAGE, renderChrome, renderPager, renderStaticValues, linkCitations} from './site.js';
import {
  renderVerdictBand, renderMarketTable, renderPoolChart, competitionCard, renderFitTable, renderHarveyLegend,
  renderRisks, initFinancials, initScorecard, buildPlan, nextCard, renderTriggers, renderMethod,
} from './sections.js';
import {renderCountryCards, renderCountry} from './country.js';

// render: builds the page's content. live: wires interactive exhibits after the fixed values are in place.
const PAGE_INIT = {
  home: {render: () => renderVerdictBand($('verdictCells'))},
  approach: {},
  market: {render: () => { renderMarketTable($('marketTable').tBodies[0]); renderPoolChart($('poolChart'), computeAll(BASE)); }},
  competition: {render: () => { $('compCards').innerHTML = Object.keys(COMPETITION).map(c => competitionCard(c)).join(''); }},
  fit: {render: () => { renderFitTable($('fitTable').tBodies[0]); renderHarveyLegend($('hvLegend')); }},
  financials: {live: initFinancials},
  risks: {render: () => renderRisks($('riskList'))},
  scorecard: {live: initScorecard},
  plan: {render: () => {
    buildPlan($('tlist'), $('phases'));
    $('sideCards').innerHTML = ['CO', 'SA', 'IN'].map(nextCard).join('');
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
init.live?.();
linkCitations();
