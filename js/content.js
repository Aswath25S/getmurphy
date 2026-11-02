import {C, SCREEN_DETAIL} from './data.js';
// content.js: copy shared between the framework pages and the country pages, initially adapted from archive/reference/index.html.
// Strings are trusted HTML. [n] citations are turned into source links at render time; data-k spans are filled from the model.

export const SLUG = {PL: 'poland', CO: 'colombia', AT: 'austria', SA: 'saudi-arabia'};

// Green-band verdicts (Exhibit "Four markets, four different answers"). chip: class on light backgrounds.
export const VERDICTS = {
  PL: {status: 'Enter · build', chip: 'ok', go: true, one: 'The biggest market, with clients already there.',
    body: 'The largest market of the four, at about $<span data-k="pool-PL"></span>M a year in fees, with the highest share of bad bank loans in the EU [6]. EU rules Murphy already follows apply [1], and clients Santander [10] and Revolut [11] already lend there.'},
  CO: {status: 'Enter · small team', chip: 'ok', one: 'Spanish is ready, and a small team can run it.',
    body: 'Murphy\'s Spanish product already works in Latin America [1]. Client BBVA runs a bank there [31] and Revolut starts lending in 2027 [26]. A small team in Mexico, where Murphy is live, can run it [1].'},
  AT: {status: 'Enter · add-on', chip: 'ok', one: 'Small, but the German team can serve it.',
    body: 'A smaller market, at about $<span data-k="pool-AT"></span>M a year in fees. Murphy\'s German product works as is, the German team next door can serve it [1], and client Santander lends there [66].'},
  SA: {status: 'Wait', chip: 'wait', one: 'Lots of lending, but almost nothing goes unpaid.',
    body: 'Only 0.9% of loans at the largest banks go bad [33], so there is little to collect, and call-centre jobs are reserved for Saudi nationals [36]. Wait, and answer any requests from Murphy\'s UAE market [1].'},
};

// Exhibit 4 rows: [value, note] for book, growth and delinquency signal, then the credit landscape.
export const MARKET = {
  PL: {book: ['PLN 237.6bn', '≈ $60bn · bank consumer loans, Jun 2026 [5]'], growth: ['+12.1%', 'year on year, Jun 2026 [5]'],
    signal: ['5.1%', 'consumer loans classed as bad ("stage 3"), Jun 2026 [5]. Poland has the highest share of bad bank loans in the EU [6][7]'],
    land: 'Erste took control of Santander Bank Polska in Jan 2026 [8] and rebranded it in Apr 2026 [9]; Revolut has 5.2M Polish customers [11]'},
  CO: {book: ['COP 223.6tn', '≈ $70bn · 28.6% of COP 781.8tn, Mar 2026 [21]'], growth: ['+3.4% real', 'year on year, Mar 2026 [21]'],
    signal: ['5.0%', 'consumer loans more than 30 days late, Mar 2026 [21]'],
    land: 'BBVA, a Murphy client, runs a bank here [31]; Revolut won a banking licence and plans consumer loans for 2027 [26]'},
  AT: {book: ['€18.824bn', 'bank consumer loans to households, Sep 2026 [64]'], growth: ['+' + ((18.824 / 17.821 - 1) * 100).toFixed(2) + '%', 'Dec 2025 to Sep 2026; +1.96% in 2025 [64]'],
    signal: ['3.0%', 'share of all Austrian bank loans that have gone bad, 2025 [65]. A stand-in: it covers all loans, not only consumer loans'],
    land: 'Santander Consumer Bank Austria: €3.75bn book, 397,000 customers [66]; private bankruptcies up 5% to 4,728 in H1 2026 [67]'},
  SA: {book: ['SAR 481.1bn', '≈ $128bn · bank consumer loans, Q1 2026 [32]'], growth: ['+0.3%', 'year on year, Q1 2026 [32]'],
    signal: ['0.9%', 'share of loans gone bad, ten largest listed banks, Q1 2026 [33]'],
    land: 'Salary-deducted repayments capped at 33.33% of gross salary [35]; Tamara (Mar 2025) and Tabby (Nov 2025) licensed for buy-now-pay-later (BNPL) [37][38]'},
};

// Exhibit 6. intensity is the author's 1–5 judgement.
export const COMPETITION = {
  PL: {intensity: 3, bullets: [
    '<b>KRUK</b>, the market-leading debt buyer: collected PLN 3.92bn on debts it had bought, in 2025, up 11% [13]; about PLN 500M planned for digital transformation in 2025–29 [14]. Its SentiOne voicebot cut call volume 23% [15].',
    'Local voicebot vendors: Lekta runs 12 voicebots at one of Poland\'s largest banks [16].',
    'About 9,000 registered collection agencies, 96% with fewer than 10 staff [17].'],
    open: 'banks and fintechs whose borrowers are up to 90 days late, plus small agencies with no technology. KRUK is investing in its own tooling, so it\'s more likely to build its own than buy Murphy\'s (my judgement).'},
  CO: {intensity: 3, bullets: [
    '<b>Callbook AI</b>: Colombian AI collections agents (phone, WhatsApp, SMS, email), accepted into Y Combinator in 2026 [27].',
    'Recordia sells AI voice agents for collections in Colombia [28]; Colektia sells AI-powered collections [29].',
    '81% of Colombian credit institutions used AI in some process in 2025 [30].'],
    open: 'the largest banks want strict compliance checks and the option to run the software on their own servers. Murphy offers both [1]; young local vendors may not yet (my judgement).'},
  AT: {intensity: 3, bullets: [
    '<b>PAIR Finance</b> (Berlin) opened a Vienna office in 2021 to sell AI- and data-driven digital collections to banks, telcos and e-commerce firms [70].',
    '<b>KSV1870</b>, the creditor-protection association, runs collections and offers debtors a PSD2 account check [80].',
    'German voice-AI platforms already market collections agents, for example Famulor [71].'],
    open: 'phone calls to a lender\'s own borrowers in their first 90 days of arrears. PAIR leads with messages and payment links [70], not calls (my reading of its launch release).'},
  SA: {intensity: 2, bullets: [
    'Customer-service jobs, including outsourced ones, must be 100% held by Saudi nationals [36].',
    'BNPL lenders run their own collections; Tamara hires collections advisors in Riyadh [39].',
    'Lenders stay responsible for any outsourced collector\'s breaches [34].'],
    open: 'I found few specialist AI collections vendors in the market, but there isn\'t much demand to fill (Exhibit 4).'},
};

// Entry plan side cards (Poland's plan is PH in data.js).
export const NEXT = {
  CO: {chip: 'ok', label: 'Colombia · small team · Q2 2027', text: 'Run it from Mexico with 2–3 people. Build Ley 2300\'s contact rules into the Spanish agent [24], then pilot with Revolut\'s Colombian loan launch [26] or with BBVA Colombia [31].'},
  AT: {chip: 'ok', label: 'Austria · add-on · Q3 2027', text: 'Serve it from the German team with one account lead in Vienna. Adapt the German agent to Austrian usage and the Inkasso fee caps [68], then pilot with Santander Consumer Bank Austria [66]. Start after Poland\'s day-90 result, so the teams aren\'t split.'},
  SA: {chip: 'wait', label: 'Saudi Arabia · wait · revisit 2028', text: 'Take inbound requests from BNPL lenders through Murphy\'s UAE market, running on the lender\'s own servers if needed [1]. Revisit if the share of late consumer loans doubles. Any build must fit the central bank\'s (SAMA) limits on collection calls [34].'},
};

// Exhibit 12, with the markets each trigger affects.
export const TRIGGERS = [
  [['PL', 'CO'], 'The Polish pilot underperforms the in-house team at day 90. Pause the Warsaw build and move that budget to a full Colombia entry, which has almost the same break-even share (Exhibit 8).'],
  [['CO'], 'If the share of late consumer loans in Colombia rises from <span data-k="co-stress-base"></span>% [21] to 6% (scenario assumption), its fee pool increases <span data-k="co-stress-growth"></span>% to $<span data-k="co-stress-pool"></span>M, or <span data-k="co-stress-pl-share"></span>% of Poland\'s base-case pool. Reassess whether a full build is justified.'],
  [['SA'], 'A Gulf BNPL lender asks for collections in Saudi Arabia. Serve it from the UAE with no local team, which turns Saudi Arabia into a near-zero-cost add-on.'],
  [['AT'], 'If the share of late consumer loans in Austria is below about <span data-k="threshold-AT"></span>, against the 3.0% all-loan stand-in [65], Austria drops out and Ireland takes its slot with other inputs at base. Separately, Ireland enters ahead of Saudi Arabia if its share of bad consumer loans is above about <span data-k="threshold-IE"></span> (Exhibit 3).'],
  [['PL'], 'Fees in Poland come in at 2% of collected instead of 3%. Poland\'s break-even share rises from about <span data-k="be-PL-base"></span>% to about <span data-k="be-PL-fee2"></span>% (Exhibit 8). The case gets thinner and Colombia\'s lower team cost matters more.'],
];

for (const code of Object.keys(MARKET)) {
  const r = SCREEN_DETAIL.find(r => r.code === code), s = r.stage2;
  MARKET[code].book[1] = `≈ $${s.bookUSDbn.toFixed(2)}bn · ${s.bookLabel} ${s.bookSource}`;
  MARKET[code].signal[0] = (s.signal * 100).toFixed(1) + '%';
}
