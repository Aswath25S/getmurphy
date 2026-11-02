// country.js: the country hub and the per-country case pages, assembled from every part of the framework.
import {C, ORDER, BASE, CURE, GM, FIT, DIM} from './data.js';
import {computeCountry, weightedScores, baseWeights, fitAverages, money} from './model.js';
import {financialLedger, ledgerValue, LEDGER_NOTE} from './ledger.js';
import {baseScreen} from './screen.js';
import {barRows, harvey} from './charts.js';
import {VERDICTS, MARKET, SLUG} from './content.js';
import {$, esc, href, countryPath} from './site.js';
import {verdictChip, competitionCard, renderRisks, buildPlan, nextCard, renderTriggers} from './sections.js';

const rankOf = code => weightedScores(baseWeights()).findIndex(s => s.code === code) + 1;
const ord = n => n + ((n % 100 > 10 && n % 100 < 14) ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

/* ---------- countries hub ---------- */
export function renderCountryCards(host) {
  host.innerHTML = ORDER.map(c => {
    const m = computeCountry(C[c], BASE);
    return `<a class="cc ccard" href="${href(countryPath(c))}">${verdictChip(c)}<h2 class="h3">${C[c].name}</h2>`
      + `<p class="sub2">${VERDICTS[c].one}</p>`
      + `<dl class="mini"><div><dt>Fee pool</dt><dd>${money(m.pool, 0)}</dd></div><div><dt>Share needed to break even</dt><dd>${m.be.toFixed(1)}%</dd></div>`
      + `<div><dt>Net gain, first 3 years</dt><dd>${money(m.cum)}</dd></div><div><dt>Overall rank</dt><dd>${ord(rankOf(c))} of ${ORDER.length}</dd></div></dl>`
      + `<span class="go">Read the case <span aria-hidden="true">→</span></span></a>`;
  }).join('');
}

/* ---------- one country ---------- */
const block = (label, title, body, more) =>
  `<section class="g csec"><div class="in"><div class="head"><span class="label">${label}</span><h2 class="h2s">${title}</h2></div>`
  + body + (more ? `<p class="more-row"><a class="more" href="${href(more[0])}">${more[1]} <span aria-hidden="true">→</span></a></p>` : '')
  + `</div></section>`;

export function renderCountry(code, host) {
  const x = C[code], j = ORDER.indexOf(code), v = VERDICTS[code], mk = MARKET[code];
  const m = computeCountry(x, BASE), rank = rankOf(code);
  const score = weightedScores(baseWeights()).find(s => s.code === code).score;

  const switcher = `<nav class="switch" aria-label="Country cases">`
    + ORDER.map(c => `<a href="${SLUG[c]}.html"${c === code ? ' aria-current="page"' : ''}>${C[c].name}</a>`).join('')
    + `</nav>`;

  const hero = `<section class="g"><div class="in panel hero country-hero"><a class="backlink" href="index.html">← All countries</a>${switcher}`
    + `<span class="label">Country case · ${x.name}</span>${verdictChip(code)}`
    + `<h1 class="ph1">${x.name}: ${v.one.replace(/\.$/, '').replace(/^./, s => s.toLowerCase())}.</h1>`
    + `<p class="lede">${v.body}</p>`
    + `<div class="kpis">`
    + `<div class="kpi"><b>${money(m.pool, 0)}</b><span>what lenders here would pay each year to recover overdue consumer loans in the first 90 days (my estimate, the "fee pool")</span></div>`
    + `<div class="kpi"><b>${m.be.toFixed(1)}%</b><span>of that money Murphy must win to cover the cost of a local team</span></div>`
    + `<div class="kpi"><b class="dark">${money(m.cum)}</b><span>${m.cum < 0 ? 'Murphy\'s net loss here over the first three years: the local team costs more than it brings in (base case)' : 'Murphy\'s net gain here over the first three years, after paying the local team (base case)'}</span></div>`
    + `<div class="kpi"><b class="dark">${score.toFixed(2)}</b><span>overall score out of 5, ranked ${ord(rank)} of ${ORDER.length}</span></div>`
    + `</div></div></section>`;

  const fact = (dt, [val, note]) => `<div class="fact"><dt>${dt}</dt><dd><b>${val}</b><small>${note}</small></dd></div>`;
  const pct = n => (n * 100).toFixed(1) + '%';
  const screen = baseScreen(), stage1 = screen.stage1.ranked.find(r => r.code === code), stage2 = screen.stage2.find(r => r.code === code);
  const s1 = stage1.rank, s2 = stage2.rank;
  const screened = `<p class="note gap">In the 24-country screen it ranked ${ord(s1)} of ${screen.stage1.ranked.length} in stage 1 (score ${stage1.score.toFixed(2)}) and ${ord(s2)} of ${screen.stage2.length} in stage 2 (score ${stage2.score.toFixed(2)}), with ability to win ${stage2.ability} of 8 (<a href="${href('framework/screen.html')}">Exhibits 2–3</a>).</p>`;
  const market = block('Market · Exhibits 4–5', 'How much collections work there is',
    `<div class="ex"><dl class="facts">${fact('Consumer loans outstanding', mk.book)}${fact('Growth', mk.growth)}${fact('Late-loan rate (used in model)', mk.signal)}`
    + `<div class="fact"><dt>Lenders and market notes</dt><dd><span>${mk.land}</span></dd></div></dl>`
    + `<div class="formula"><span class="label">Fee pool, base case</span><p><span class="num">$${(x.book / 1e9).toFixed(1)}bn</span> loans × <span class="num">${pct(x.stress)}</span> late × <span class="num">${BASE.K}</span> yearly flow × <span class="num">${Math.round(CURE * 100)}%</span> collected × <span class="num">${BASE.fee.toFixed(1)}%</span> fee × <span class="num">${x.price.toFixed(2)}</span> price index ≈ <b class="num">${money(m.pool, 0)}</b> a year</p>`
    + `<p class="src plain">In plain words: how much is lent, how much of it goes overdue, how much is recovered, and the fee a lender pays, adjusted for local wages. The yearly-flow multiplier and fee are my assumptions; the price index is √(GDP per capita ÷ Poland's) [57], capped at 1.5; 79% is an author assumption informed by Murphy's published 76–81% pilot collection rates [1], not an observed rate for this market. Inputs shown in the formula are rounded; calculations retain full precision.</p></div>${screened}</div>`,
    ['framework/market.html', 'Compare all four markets']);

  const comp = block('Competition · Exhibit 6', 'Who already sells AI collections here',
    competitionCard(code, {withName: false}) + `<p class="src plain gap">Assumption: how crowded the market is (1 = empty, 5 = crowded) is my judgement from the vendors found, their funding and the pressure on prices.</p>`,
    ['framework/competition.html', 'See the full competitive landscape']);

  const fit = block('Company fit · Exhibit 7', 'How ready Murphy is to win here',
    `<div class="ex"><div class="frows">` + FIT.map(([dim, vals, notes]) =>
      `<div class="frow"><span class="hb">${harvey(vals[j])}<b>${esc(dim)}</b></span><span><span class="sr">${vals[j]} of 4. </span>${esc(notes[j])}</span></div>`
    ).join('') + `<div class="frow total"><b>Average</b><b>${fitAverages()[j].toFixed(1)} of 4</b></div></div>`
    + `<p class="src">Markets and languages as shown on Murphy's site [1]. Assumption: the ratings (filled circles, out of 4) are my judgement.</p></div>`,
    ['framework/fit.html', 'Compare fit across markets']);

  const yrs = ['Y1', 'Y2', 'Y3'], ledger = financialLedger(m, x.cost);
  const row = (label, vals, total, cls = '') => `<tr${cls}><th>${label}</th>${vals.map(v => `<td class="n">${ledgerValue(v)}</td>`).join('')}<td class="n"><b>${ledgerValue(total)}</b></td></tr>`;
  const fin = block('Financials · Exhibit 8', 'Does it pay for itself within three years?',
    `<div class="ex"><div class="tscroll" tabindex="0" role="region" aria-label="${x.name} 3-year economics"><table><thead><tr><th>$M, base case</th>${yrs.map(y => `<th class="n">${y}</th>`).join('')}<th class="n">Total</th></tr></thead><tbody>`
    + row('Revenue', ledger.revenue, ledger.totals.revenue)
    + row(`Left after call costs (${Math.round(GM * 100)}%)`, ledger.gross, ledger.totals.gross)
    + row('Local team cost', ledger.cost.map(c => -c), -ledger.totals.cost)
    + row('Contribution (what Murphy keeps)', ledger.contribution, ledger.totals.contribution, ' class="hl"')
    + `</tbody></table></div><p class="note rounding-note">${LEDGER_NOTE}</p>`
    + `<p class="note">To cover the cost of its team in year 3, Murphy needs <b>${m.be.toFixed(2)}%</b> of the fee pool. To also repay the costs of years 1 and 2, it needs <b>${m.be3.toFixed(2)}%</b> by year 3. The base case assumes ${BASE.share}%.</p>`
    + `<p class="src">Base case: ${BASE.fee.toFixed(1)}% fee, ${BASE.K}× yearly-flow multiplier, ${BASE.share}% share of the fee pool by year 3, local team cost ${x.cost.map(c => c.toFixed(1)).join(' / ')} ($M, Y1–Y3). All are my assumptions.</p></div>`,
    ['framework/financials.html', 'Change the assumptions in the model']);

  const risks = block('Risks · Exhibit 9', 'What could go wrong',
    `<div class="ex"><div class="risks" id="cRisks"></div><p class="src">Assumption: likelihood and impact ratings are my judgement. The rules they describe are cited.</p></div>`,
    ['framework/risks.html', 'See risks for all four markets']);

  const scores = block('Scorecard · Exhibit 10', `Ranked ${ord(rank)} of ${ORDER.length}, with ${score.toFixed(2)} out of 5`,
    `<div class="ex"><div class="cmp" id="cScores"></div><p class="src">Each question scored 1–5 (my judgement); the percentage in brackets is how much it counts. Risk: 5 = safest.</p></div>`,
    ['framework/scorecard.html', 'Try your own weights']);

  const nextBody = code === 'PL'
    ? `<div class="ex-h"><span class="label">Exhibit 11</span><span class="ex-t" id="plan-t">Poland: preparation and the 2027 operating year</span></div>`
      + `<div class="tabs"><ul class="tlist" role="tablist" aria-labelledby="plan-t" aria-orientation="horizontal" id="tlist"></ul><div class="stage"><div class="phases" id="phases"></div></div></div>`
    : `<div class="side one">${nextCard(code)}</div>`;
  const next = block('Entry plan · Exhibits 11–12', code === 'PL' ? 'Enter through a trial with an existing client, not an office' : 'Next step',
    nextBody + `<figure class="ex after"><div class="ex-h"><span class="label">Exhibit 12</span><span class="ex-t">What would change this recommendation</span></div><ul class="checks" id="cTriggers"></ul></figure>`,
    ['framework/plan.html', 'See the full entry plan']);

  host.innerHTML = hero + market + comp + fit + fin + risks + scores + next;

  const sw = host.querySelector('.switch'), cur = sw.querySelector('[aria-current]');
  if (sw.scrollWidth > sw.clientWidth) sw.scrollLeft = cur.offsetLeft - 16;
  renderRisks($('cRisks'), code);
  barRows($('cScores'), DIM.map(([k, label, w, s]) => ({key: k, label: `${label} (${w}%)`, v: s[j], hi: code === 'PL'})),
    {min: 0, max: 5, show: v => String(v)});
  renderTriggers($('cTriggers'), code);
  if (!$('cTriggers').children.length) $('cTriggers').closest('figure').remove();
  if (code === 'PL') buildPlan($('tlist'), $('phases'));
}
