// content.js: copy shared between the framework pages and the country pages, verbatim from reference/index.html.
// Strings are trusted HTML. [n] citations are turned into source links at render time; data-k spans are filled from the model.

export const SLUG = {PL: 'poland', CO: 'colombia', AT: 'austria', SA: 'saudi-arabia'};

// Green-band verdicts (Exhibit "Four markets, four different answers"). chip: class on light backgrounds.
export const VERDICTS = {
  PL: {status: 'Enter · build', chip: 'ok', go: true, one: 'The largest fee pool and the warmest way in.',
    body: 'About $<span data-k="pool-PL"></span>M a year in fees in the base case, the EU\'s highest bank NPL ratio [6], and the EU rulebook Murphy already runs [1]. Way in through Santander Consumer Bank Polska [10] and Revolut\'s 5.2M Polish customers [11].'},
  CO: {status: 'Enter · light', chip: 'ok', one: 'The best product fit, nearly the same economics.',
    body: 'Spanish is live in Murphy\'s Latin American markets [1], and BBVA, a Murphy client [2], runs a bank in Colombia [31]. Revolut won a Colombian bank licence and plans unsecured consumer loans for 2027 [26]. Run it from Mexico, where Murphy is already live [1].'},
  AT: {status: 'Enter · add-on', chip: 'ok', one: 'Small, but almost free to add from Germany.',
    body: 'About $<span data-k="pool-AT"></span>M a year in fees on a €18.8bn consumer book [64]. German is already live, and Germany and Italy are next door [1]. Santander Consumer Bank Austria has a €3.75bn book and 397,000 customers [66].'},
  SA: {status: 'Wait', chip: 'wait', one: 'A big loan book with almost nothing overdue.',
    body: 'A 0.9% NPL ratio at the ten largest listed banks [33] and 0.3% consumer-loan growth [32] cap the volume. Call-centre jobs are reserved for Saudi nationals [36]. Serve inbound BNPL demand from Murphy\'s UAE market [1].'},
};

// Exhibit 4 rows: [value, note] for book, growth and delinquency signal, then the credit landscape.
export const MARKET = {
  PL: {book: ['PLN 237.6bn', '≈ $60bn · bank consumer loans, Jun 2026 [5]'], growth: ['+12.1%', 'year on year, Jun 2026 [5]'],
    signal: ['5.1%', 'consumer loans in stage 3 (impaired), Jun 2026 [5]. Poland has the EU\'s highest bank NPL ratio [6][7]'],
    land: 'Erste took control of Santander Bank Polska in Jan 2026 [8] and rebranded it in Apr 2026 [9]; Revolut has 5.2M Polish customers [11]'},
  CO: {book: ['COP 223.6tn', '≈ $70bn · 28.6% of COP 781.8tn, Mar 2026 [21]'], growth: ['+4.1% real', 'year on year, Aug 2026 [22]'],
    signal: ['4.9%', 'consumer loans past due (&gt;30 days), Aug 2026 [22]; 7.3% in Nov 2024 [23]'],
    land: 'Total loans reached COP 803.4tn in Aug 2026 [22]; an analyst forecast expects loan quality to come under pressure in H2 2026 [23]'},
  AT: {book: ['€18.8bn', '≈ $21bn · bank consumer loans to households, Sep 2026 [64]'], growth: ['+5.6%', 'Dec 2025 to Sep 2026; +2.0% in 2025 [64]'],
    signal: ['3.0%', 'all-loan NPL ratio of Austrian banks, 2025 [65]. Proxy: no consumer-only figure is published'],
    land: 'Santander Consumer Bank Austria: €3.75bn book, 397,000 customers [66]; private bankruptcies up 5% to 4,728 in H1 2026 [67]'},
  SA: {book: ['SAR 481.1bn', '≈ $128bn · bank consumer loans, Q1 2026 [32]'], growth: ['+0.3%', 'year on year, Q1 2026 [32]'],
    signal: ['0.9%', 'NPL ratio, ten largest listed banks, Q1 2026 [33]'],
    land: 'Salary-deducted repayments capped at 33.33% of gross salary [35]; Tamara (Mar 2025) and Tabby (Nov 2025) licensed for BNPL [37][38]'},
};

// Exhibit 6. intensity is the author's 1–5 judgement.
export const COMPETITION = {
  PL: {intensity: 3, bullets: [
    '<b>KRUK</b>, the market-leading debt buyer: PLN 3.92bn repaid on its purchased portfolios in 2025, up 11% [13]; about PLN 500M planned for digital transformation in 2025–29 [14]. Its SentiOne voicebot cut call volume 23% [15].',
    'Local voicebot vendors: Lekta runs 12 voicebots at one of Poland\'s largest banks [16].',
    'About 9,000 registered collection agencies, 96% with fewer than 10 staff [17].'],
    open: 'banks and fintechs on accounts 0–90 days past due, plus small agencies with no technology. KRUK is investing in its own tooling, so it\'s more likely to build than buy (my judgement).'},
  CO: {intensity: 3, bullets: [
    '<b>Callbook AI</b>: Colombian AI collections agents (phone, WhatsApp, SMS, email), accepted into Y Combinator in 2026 [27].',
    'Recordia sells AI voice agents for collections in Colombia [28]; Colektia sells AI-powered collections [29].',
    '81% of Colombian credit institutions used AI in some process in 2025 [30].'],
    open: 'tier-1 banks want enterprise compliance and on-premise options, which Murphy offers [1] and seed-stage local vendors may not yet (my judgement).'},
  AT: {intensity: 3, bullets: [
    '<b>PAIR Finance</b> (Berlin) opened a Vienna office in 2021 to sell AI- and data-driven digital collections to banks, telcos and e-commerce firms [70].',
    '<b>KSV1870</b>, the creditor-protection association, runs collections and offers debtors a PSD2 account check [80].',
    'German voice-AI platforms already market collections agents, for example Famulor [71].'],
    open: 'voice calls on a lender\'s own 0–90-day accounts. PAIR leads with messages and payment links [70], not calls (my reading of its launch release).'},
  SA: {intensity: 2, bullets: [
    'Customer-service jobs, including outsourced ones, must be 100% held by Saudi nationals [36].',
    'BNPL lenders run their own collections; Tamara hires collections advisors in Riyadh [39].',
    'Lenders stay responsible for any outsourced collector\'s breaches [34].'],
    open: 'I found few specialist AI collections vendors in the market, but there isn\'t much demand to fill (Exhibit 4).'},
};

// Entry plan side cards (Poland's plan is PH in data.js).
export const NEXT = {
  CO: {chip: 'ok', label: 'Colombia · light · Q2 2027', text: 'Run it from Mexico with 2–3 people. Build Ley 2300\'s contact rules into the Spanish agent [24], then pilot with Revolut\'s Colombian loan launch [26] or with BBVA Colombia [31].'},
  AT: {chip: 'ok', label: 'Austria · add-on · Q3 2027', text: 'Serve it from the German team with one account lead in Vienna. Adapt the German agent to Austrian usage and the Inkasso fee caps [68], then pilot with Santander Consumer Bank Austria [66]. Start after Poland\'s day-90 result, so the teams aren\'t split.'},
  SA: {chip: 'wait', label: 'Saudi Arabia · wait · revisit 2028', text: 'Take inbound requests from BNPL lenders through Murphy\'s UAE market, on-premise if needed [1]. Revisit if consumer delinquency doubles. Any build must fit SAMA\'s call caps [34].'},
};

// Exhibit 12, with the markets each trigger affects.
export const TRIGGERS = [
  [['PL', 'CO'], 'The Polish pilot underperforms the in-house team at day 90. Pause the Warsaw build and move that budget to a full Colombia entry, which has almost the same break-even share (Exhibit 8).'],
  [['CO'], 'Colombian consumer delinquency rises from 4.9% [22] to 6%, as the analyst outlook allows [23]. Colombia\'s fee pool grows by about a fifth (6.0 ÷ 4.9), close to Poland\'s, so move it up to a full build.'],
  [['SA'], 'A Gulf BNPL lender asks for collections in Saudi Arabia. Serve it from the UAE with no local team, which turns Saudi Arabia into a near-zero-cost add-on.'],
  [['AT'], 'Austrian consumer delinquency turns out to be below about 1.2%, against the 3.0% all-loan proxy [65]. Austria drops off the shortlist (Exhibit 3). Ireland, the runner-up, takes the slot if its consumer NPL is above about 2.6% [75].'],
  [['PL'], 'Fees in Poland come in at 2% of collected instead of 3%. Poland\'s break-even share rises from about <span data-k="be-PL-base"></span>% to about <span data-k="be-PL-fee2"></span>% (Exhibit 8). The case gets thinner and Colombia\'s lower team cost matters more.'],
];
