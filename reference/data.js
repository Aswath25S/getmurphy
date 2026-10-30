// data.js — verified inputs for "Murphy's Next Market".
// Generated from the fact-checked reference page (30 Oct 2026). Use these values verbatim.
// Facts carry citations [n] that refer to SOURCES below; anything not cited is marked as an assumption on the page.

export const FX={PLN:3.9473,COP:3185.01,SAR:3.75,INR:94.91};

export const C={
    PL:{name:'Poland',book:237.6e9/FX.PLN,stress:.051,price:1.0,cost:[1.6,1.8,2.0],sig:'5.1% stage 3'},
    CO:{name:'Colombia',book:0.286*781.8e12/FX.COP,stress:.049,price:0.6,cost:[1.0,1.2,1.4],sig:'4.9% past due'},
    SA:{name:'Saudi Arabia',book:481.1e9/FX.SAR,stress:.009,price:1.2,cost:[2.2,2.4,2.6],sig:'0.9% NPL'},
    IN:{name:'India',book:19.9e12/FX.INR,stress:.017,price:0.3,cost:[1.2,1.5,1.8],sig:'1.7% GNPA'}};

export const ORDER=['PL','CO','SA','IN'],CURE=.79,GM=.70,BASE={fee:3,K:2,share:5};

export const FIT=[
    ['Language ready',[2,4,4,1],['Polish not shown on Murphy\'s site','Spanish live in Latin America','Arabic live (UAE)','Hindi listed; many more languages needed']],
    ['Rulebook reuse',[4,2,2,1],['EU rules already handled','New: Ley 2300','New: SAMA 2025 rules','New: RBI 2027 directions']],
    ['Warm client paths',[4,3,1,0],['Santander Consumer, Revolut (live)','BBVA; Revolut from 2027','None confirmed','None']],
    ['Nearby live market',[4,4,4,0],['Germany live','Mexico, Brazil, Chile live','UAE live','None nearby']],
    ['Low adaptation cost',[3,4,2,1],['Voice tuning only','Contact rules only','Call caps, Saudized staff','New price point']]];

export const RISKS=[
    ['Poland','Polish voice quality on real collections calls','Murphy\'s published pilots are anonymised and none is Polish [1]. Mitigation: a 90-day head-to-head pilot on 0–30-day accounts before any scale-up, like Murphy\'s tier-1 Spanish bank pilot [1].','Med','High'],
    ['Poland','Erste Bank Polska is newly under Erste','Erste took control in Jan 2026 [8] and rebranded the bank in Apr 2026 [9]. Integrations often slow vendor decisions (my judgement). Mitigation: lead with Santander Consumer and Revolut, and approach Erste in H2 2027.','Med','Low'],
    ['Poland','New EU duties: AI disclosure and CCD2 forbearance','Mostly a tailwind. AI systems that talk to people must disclose they are AI from 2 Aug 2026, with fines up to €15M or 3% of turnover [18]. Lenders must offer reasonable forbearance before enforcement from 20 Nov 2026 [19][20]. Murphy already discloses that it is an AI and runs affordability checks [1].','High','Low'],
    ['Colombia','Ley 2300 ("Dejen de fregar") contact limits','Once a debtor is reached, they can\'t be contacted through several channels in the same week or more than once a day. Calls are allowed Mon–Fri 7am–7pm and Sat 8am–3pm, never on Sundays or holidays, and only on channels the debtor authorised. Personal references can\'t be contacted [24]. The Constitutional Court upheld the law in 2024 [25]. Mitigation: make it the pitch. Fewer allowed attempts make each right-party contact more valuable, which is what Murphy\'s contact strategy is built for [1].','High','Med'],
    ['Colombia','Fast-moving local AI vendors','Callbook AI joined Y Combinator in 2026 [27] and will likely compete on price. Mitigation: sell to tier-1 banks and Revolut, where audit trails and on-premise deployment matter [1].','Med','Med'],
    ['Saudi Arabia','SAMA call caps and conduct rules','Collection calls are capped at ten per 30 days per financing product, must happen in official working hours, and must be recorded, with the caller identified [34]. That limits how much an AI agent can add.','High','Med'],
    ['Saudi Arabia','Politics of automating jobs reserved for nationals','Customer-service roles, including outsourced ones, are 100% Saudized [36]. If pursued, position Murphy as supporting Saudi teams, not replacing them.','Med','High'],
    ['Saudi Arabia','Not enough delinquency to collect','A 0.9% NPL ratio [33] and 0.3% consumer-loan growth [32] cap volume, whatever Murphy does. This is structural.','High','High'],
    ['India','Price compression and new RBI rules','From 1 Jan 2027, recovery contact is allowed only 08:00–19:00, and every recovery call must be recorded and kept for six months, with the borrower told it is recorded [45][46]. That fits Murphy, but funded local vendors [47]–[50] will comply at Indian cost levels.','High','High']];

export const DIM=[['market','Market',30,[4,3,2,4]],['competition','Competition',20,[3,3,4,1]],['fit','Company fit',25,[4,4,3,1]],['finance','Financials',15,[4,3,1,2]],['risk','Risk (5 = safest)',10,[4,3,3,2]]];

export const PH=[
    ['Nov – Dec 2026','Prepare','Make the product Polish',[['Voice','Tune Polish voice and intent on recorded collections calls from a design partner.'],['Rulebook','GDPR, AI disclosure [18], the CCD2 forbearance flow [20] and local calling rules.'],['Pilot terms','Pre-agree terms with Santander Consumer Bank Polska [10] through Murphy\'s Santander relationship [2].']]],
    ['Q1 2027','Prove','90-day paid pilot, head to head',[['Scope','Accounts 0–30 days past due, split against the in-house team, as in Murphy\'s Spanish bank pilot [1].'],['Success bar','Recovery ≥ the in-house team · 100% of calls pass compliance QA · cost per złoty collected down ≥40% (targets I set).'],['Hiring','A Warsaw country lead and two deployment engineers, only after day 45 if the bar is being met.']]],
    ['Q2 2027','Convert','First contract, second logo',[['Contract','Convert the pilot into production.'],['Second logo','Revolut\'s Polish loan book [12], plus one BNPL or consumer-finance lender.'],['Agencies','A self-serve tier for small collection agencies (about 9,000, 96% with fewer than 10 staff) [17].']]],
    ['H2 2027','Scale','3–5 lenders live, break-even run rate',[['Target','About 2% of the Polish pool, roughly $3M a year in revenue, which covers the entry team (Exhibit 6).'],['Next banks','Approach Erste Bank Polska [9] once its integration settles.'],['Template','Reuse Poland as the template for neighbouring EU markets.']]]];

export const ok='<span class="chip ok">Verified</span>',fix='<span class="chip wait">Corrected</span>',rm='<span class="chip no">Removed</span>';

export const VLOG=[
    ['Murphy markets, languages, pilot results','14 markets; 76–81% collected; +4 pts; −60% cost','[1]','Full read',ok],
    ['Murphy clients','Santander, Revolut, BBVA','[2]','Full read',ok],
    ['Murphy funding','$15M pre-seed + seed, Jul 2025, led by Northzone','[3]','Full read',ok],
    ['Murphy fee model','Percentage fee on successful collection','[4]','Search extract',ok],
    ['Poland consumer book','PLN 237.6bn (Jun 2026), +12.1%','[5]','Full read',fix+' was PLN 319bn from a data aggregator with a broader definition'],
    ['Poland delinquency signal','5.1% consumer stage 3 (Jun 2026)','[5]','Full read',fix+' was 4.9% all-loan NPL'],
    ['Poland highest EU NPL ratio','Highest in EU (Mar 2026)','[6][7]','Full read',ok],
    ['Erste control and rebrand','Completed 9 Jan 2026; rebrand 24–26 Apr 2026','[8][9]','Full read',ok],
    ['Santander Consumer Bank Polska','100% Santander-owned','[10]','Full read',ok],
    ['Revolut in Poland','5.2M customers (Jun 2026); personal loans','[11][12]','Full read',fix+' date confirmed; was "5M+"'],
    ['KRUK figures','PLN 3,920M repaid 2025; ~PLN 500M digital 2025–29','[13][14]','Full read',ok],
    ['KRUK voicebot','23% call volume reduction','[15]','Full read',ok],
    ['Polish collection agencies','~9,000; 96% under 10 staff','[17]','Search extract',ok+' commercial directory based on the company register'],
    ['EU AI Act Art. 50','From 2 Aug 2026; fines up to €15M / 3%','[18]','Full read',ok],
    ['CCD2','Applies 20 Nov 2026; Art. 35 forbearance','[19][20]','Full read',ok],
    ['Colombia consumer book','COP 223.6tn (28.6% of 781.8tn, Mar 2026)','[21]','Full read',ok],
    ['Colombia delinquency and growth','4.9% past due, +4.1% real (Aug 2026)','[22]','Full read',fix+' was 5.0% (Mar 2026); updated to latest'],
    ['Colombia contact law','Ley 2300 Art. 2–4 as written','[24][25]','Full read',fix+' a "two calls a week" cap is not in the law'],
    ['Revolut Colombia','Bank licence; unsecured loans planned for 2027','[26]','Full read',ok],
    ['Colombian competitors','Callbook AI, Recordia, Colektia','[27]–[29]','Full read',fix+' removed vendors I could not verify'],
    ['Colombia AI adoption','81% of credit institutions in 2025','[30]','Full read',ok],
    ['Saudi consumer loans','SAR 481.1bn, +0.3% (Q1 2026)','[32]','Full read',ok],
    ['Saudi NPL','0.9%, ten largest listed banks','[33]','Full read',fix+' scope clarified (not whole sector)'],
    ['SAMA collection rules','10 calls / 30 days / product; recorded','[34]','Full read',fix+' added; not in the first draft'],
    ['SAMA salary-deduction cap','33.33% of gross salary','[35]','Full read',ok],
    ['Saudization','100% of customer-service jobs','[36]','Full read',ok],
    ['BNPL licences','Tamara 3 Mar 2025; Tabby Nov 2025','[37][38]','Full read',ok],
    ['Murphy "Dubai hub"','—','[1]','Full read',rm+' not on Murphy\'s site; now "UAE market"'],
    ['India retail book','₹16.5 + 3.4 lakh cr; PL +12.9% (Mar 2026)','[41]','Full read',ok],
    ['India asset quality','1.7% unsecured GNPA; fintech 56.8% of <₹50k','[42][43][44]','Secondary',ok+' RBI report blocks automated reading; two summaries agree'],
    ['RBI recovery directions','08:00–19:00; record and keep 6 months; 1 Jan 2027','[45][46]','Secondary',ok+' two legal summaries agree'],
    ['Indian competitors','Credgenics, Spocto, DPDzero, Mobicule, Saarthi.ai','[47]–[50]','Full read',fix+' removed vendors I could not verify'],
    ['Agency fee range','10–35% (Germany)','[51]','Search extract',fix+' now labelled as a German benchmark'],
    ['Exchange rates','PLN 3.9473; COP 3,185.01; SAR 3.75; INR 94.91','[52][53][40][54]','Full read',fix+' COP was 3,800 (out of date); all rates now dated Oct 2026'],
    ['Model outputs','Pool, contribution, break-even','Exhibit 6','Code',fix+' recomputed; Poland pool $203M → $146M; cumulative $7.4M → $3.8M']];

export const SRC=[
    ['1','Murphy: company website (markets, languages, pilot results, product)','https://www.getmurphy.ai/'],
    ['2','Murphy: Founder\'s Associate job posting (clients: Santander, Revolut, BBVA)','https://talent.seedcamp.com/companies/murphy-2/jobs/89336198-founder-s-associate'],
    ['3','Finovate: Murphy raises $15 million (Jul 2025)','https://finovate.com/spanish-ai-debt-collection-startup-murphy-raises-15-million/'],
    ['4','Sifted: Murphy\'s $15m raise and fee model (Jul 2025)','https://sifted.eu/articles/ai-agents-debt-murphy'],
    ['5','KNF: Polish banking sector monthly data, June 2026 (consumer loans, stage 3)','https://www.knf.gov.pl/knf/pl/komponenty/img/Dane_sektora_bankowego_06_2026_99280.pdf'],
    ['6','Statista: Poland had the EU\'s highest NPL ratio (Mar 2026)','https://statista.com/statistics/896038/non-performing-bank-loans-in-western-europe'],
    ['7','EBA Risk Dashboard Q1 2026 (country NPL chart)','https://eba.europa.eu/sites/default/files/2026-06/67e6b7ed-66da-4c0d-953d-4e6842933598/EBA%20Dashboard%20-%20Q1%202026.pdf'],
    ['8','Erste Group: completes acquisition of Santander Bank Polska stake (9 Jan 2026)','https://www.erstegroup.com/en/news-media/press-releases/2026/01/09/erste-group-completes-acquisition-of-controlling-stake-in-santander-bank-polska'],
    ['9','money.pl: Santander Bank Polska becomes Erste Bank Polska (Apr 2026)','https://direct.money.pl/artykuly/porady/santander-zmienia-sie-w-erste-bank-polska-rebranding-przewodnik-klienta'],
    ['10','Zonebourse: Santander sole owner of Santander Consumer Bank in Poland (Jan 2026)','https://www.boursorama.com/bourse/actualites-amp/santander-finalise-la-cession-de-49-de-santander-bank-polska-e2cf37e9ce818c45876dbf6d34803654'],
    ['11','money.pl: Revolut has 5.2M customers in Poland (23 Jun 2026)','https://direct.money.pl/artykuly/porady/revolut-wyprzedzil-mbank-i-millennium-korzysta-z-niego-juz-5,2-mln-klientow-w-polsce'],
    ['12','Revolut Poland: personal loans','https://www.revolut.com/en-PL/personal-loans/5000-pln-loan/'],
    ['13','KRUK announcement via Strefa Inwestorów: 2025 repayments PLN 3,920M','https://strefainwestorow.pl/wiadomosci/20260109/kruk-w-2025-roku-39-mld-zl-splat-i-22-mld-zl-inwestycji-w-portfele'],
    ['14','KRUK: Strategy for 2025–2029 (company release)','https://mfn.se/a/kruk/adoption-of-strategy-for-2025-2029'],
    ['15','SentiOne: KRUK voicebot case study (23% call volume reduction)','https://casestudies.com/company/sentione/case-study/23-call-volume-reduction-in-the-kruk-call-center-thanks-to-sentione-voicebot'],
    ['16','Antyweb: Lekta voicebots at a large Polish bank (Jan 2023)','https://antyweb.pl/halo-tu-voicebot'],
    ['17','InfobelPRO: debt collection agencies in Poland (registry-based directory)','https://www.infobelpro.com/companies/poland/debt-collection-agencies'],
    ['18','Cooley: EU AI Act transparency obligations take effect (Aug 2026)','https://www.cooley.com/news/insight/2026/2026-08-03-eu-ai-act-transparency-obligations-take-effect-2-august-2026'],
    ['19','Regulation Tomorrow: CCD II published; applies from 20 Nov 2026','https://www.regulationtomorrow.com/2023/10/published-in-oj-ccd-ii/'],
    ['20','Directive (EU) 2023/2225, Article 35 (text)','https://lawplayer.com/eu/article/32023L2225/art_35'],
    ['21','Ciclo de Riesgo, citing SFC: Colombian loan portfolio, March 2026','https://cicloderiesgo.com/colombia/viviendo-el-credito/las-tres-miradas-de-la-calidad-de-cartera-marzo-2026-en-colombia-mora'],
    ['22','El Tiempo, citing SFC: loans reach COP 803.4tn, August 2026 data (17 Oct 2026)','https://www.eltiempo.com/economia/los-prestamos-en-colombia-completan-16-meses-de-crecimiento-y-llegan-a-803-4-billones-tras-mas-de-dos-anos-de-caidas-segun-la-superfinanciera-3594206'],
    ['23','Acciones & Valores: Colombian financial system outlook (26 Jan 2026)','https://www.accivalores.com/wp-content/uploads/Indicadores-del-sistema-financiero-colombiano-2025-2026-1.pdf'],
    ['24','Ley 2300 de 2023 (official text, Colpensiones legal compilation)','https://normativa.colpensiones.gov.co/colpens/compilacion/docs/ley_2300_2023.htm'],
    ['25','Constitutional Court ruling C-278/24 upholding Ley 2300 (summary)','https://ambitojuridico.com/sites/default/files/2024-07/Com-Sent-C-278-24.pdf'],
    ['26','Reuters via AOL: Revolut wins Colombia bank licence, launch in 2027 (15 Sep 2026)','https://www.aol.com/articles/revolut-wins-colombia-bank-license-170017000.html'],
    ['27','La República: Callbook AI accepted by Y Combinator (23 Jun 2026)','https://larepublica.co/finanzas/la-startup-de-cobranzas-callbook-ai-fue-seleccionada-por-y-combinator-este-ano-4420994'],
    ['28','Emprendedores: Recordia AI voice agents for collections in Colombia (9 Mar 2026)','https://emprendedores.es/noticias-de-empresa/agentes-virtuales-de-voz-en-cobranzas-recordia-automatiza-recordatorios-seguimientos-y-acuerdos-de-pago/'],
    ['29','Colektia: AI collections in Colombia','https://colektia.com/en/collection-agency-colombia'],
    ['30','Enter.co, citing SFC (Mar 2026): AI use by credit institutions','https://www.enter.co/otros/ia-para-cobrar-deudas-asi-funcionan-los-agentes-que-negocian-con-los-clientes/'],
    ['31','BBVA: BBVA Colombia first-half 2026 results (18 Aug 2026)','https://www.bbva.com/es/co/economia-y-finanzas/bbva-colombia-registra-utilidades-record-por-769-000-millones-y-cierra-el-mejor-primer-semestre-de-su-historia-reciente/'],
    ['32','SAMA: Key Economic Developments Q1 2026','https://www.sama.gov.sa/en-US/Publications/EconomicReports/DevelopmentReports/Key_Economic_Developments_Q1_2026-EN.pdf'],
    ['33','Alvarez & Marsal: KSA Banking Pulse Q1 2026 (top 10 listed banks)','https://www.alvarezandmarsal.com/sites/default/files/2026-07/KSA_Pulse_Q1%2C2026_English.pdf'],
    ['34','SAMA Rulebook: Debt Collection Regulations for Individual Customers (6 Mar 2025)','https://rulebook.sama.gov.sa/en/node/10400'],
    ['35','SAMA Rulebook: quantitative principles of responsible lending (33.33% cap)','https://rulebook.sama.gov.sa/node/1971'],
    ['36','Argaam: 100% localization of customer-service jobs (20 Dec 2022)','https://www.argaam.com/en/article/articledetail/id/1610325'],
    ['37','SAMA: Tamara Finance licensed for consumer finance and BNPL (3 Mar 2025)','https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-1079.aspx'],
    ['38','SAMA: Tabby Finance licensed for BNPL (Nov 2025)','https://www.sama.gov.sa/en-US/News/Pages/news-1116.aspx'],
    ['39','Tamara careers: Collections Advisor, Riyadh','https://job-boards.eu.greenhouse.io/tamara/jobs/4895277101'],
    ['40','Arabian Business: SAMA keeps the riyal peg at 3.75 per dollar','https://www.arabianbusiness.com/currencies/446152-saudi-central-bank-affirms-commitment-to-currency-peg-against-dollar'],
    ['41','CRIF High Mark: How India Lends, March 2026','https://www.crifhighmark.com/media/6802/how-india-lends-report-may-2026.pdf'],
    ['42','Policy Circle: RBI Financial Stability Report, June 2026 (GNPA figures)','https://www.policycircle.org/economy/rbi-financial-stability-report-loans/'],
    ['43','Kotak Neo: RBI FSR June 2026 (fintech share and delinquency of small loans)','https://www.kotakneo.com/news/regulations/rbi-financial-stability-report-bank-npas-below-2-percent-fy28/'],
    ['44','Marcellus: RBI FSR June 2026 (SMA-1 rising)','https://marcellus.in/blogs/rbi-fsr-continues-to-sound-alarm-bells/'],
    ['45','TaxUpdate: RBI Amendment Directions of 6 Aug 2026 on loan recovery','https://taxupdate.in/finance/843/rbi-loan-recovery-rules-2027-responsible-business-conduct-amendment-directions-6-august-2026-recovery-agents/'],
    ['46','CorpLawUpdates: RBI Amendment Directions on recovery agents, 2026','https://www.corplawupdates.in/updates/rbi-amendment-directions-recovery-agents-loan-dues-2026'],
    ['47','Credgenics: $50M Series B (9 Aug 2023)','https://credgenics.com/credgenics-raises-50-mn-funding-in-series-b'],
    ['48','CB Insights: spocto (majority acquired by CredAvenue, Feb 2022)','https://www.cbinsights.com/investor/spocto-solutions'],
    ['49','CB Insights: Credgenics competitors (Mobicule, Saarthi.ai)','https://www.cbinsights.com/company/credgenics/financials'],
    ['50','CB Insights: DPDzero','https://www.cbinsights.com/company/creditmate/financials'],
    ['51','Global Law Experts: German agency contingency fees 10–35%','https://globallawexperts.com/debt-collection-agency-vs-lawyer-germany/'],
    ['52','PAP: NBP average exchange rates, 29 Oct 2026 (USD 3.9473)','https://biznes.pap.pl/wiadomosci/gospodarka/tabela-kursow-srednich-nbp-nr-211anbp2026'],
    ['53','Portafolio: Colombian TRM 3,185.01 (23 Oct 2026)','https://www.portafolio.co/economia/finanzas/precio-del-dolar-hoy-en-colombia-asi-cotiza-la-divisa-al-cierre-de-la-semana-504976'],
    ['54','ThePrint: rupee closes at 94.91 per dollar (19 Oct 2026)','https://theprint.in/economy/rupee-falls-2-paise-to-close-at-94-91-against-us-dollar/3076271/']];

// Convenience aliases
export const COUNTRIES = C;
export const SOURCES = SRC;
