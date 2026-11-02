// data.js — sourced inputs and explicitly identified assumptions for "Murphy's Next Market".
// Authoritative sourced inputs, captured 31 Oct 2026. Historical reference copies are archived.
// Facts carry citations [n] that refer to SOURCES below; anything not cited is marked as an assumption on the page.

export const FX={PLN:3.9473,COP:3185.01,SAR:3.75,EUR:1.1145,DKK:7.4755,INR:94.91};


export const ORDER=['PL','CO','AT','SA'],CURE=.79,GM=.70,BASE={fee:3,K:2,share:5};

export const FIT=[
    ['Language ready',[2,4,4,4],['Polish not shown on Murphy\'s site','Spanish live in Latin America','German live (Germany)','Arabic live (UAE)']],
    ['Rules already handled',[4,2,4,2],['EU rules already handled','New: Ley 2300','EU rules + Inkasso-VO fee caps','New: SAMA 2025 rules']],
    ['Existing clients to introduce us',[4,3,3,1],['Santander Consumer, Revolut (live)','BBVA; Revolut from 2027','Santander Consumer Austria','None confirmed']],
    ['Nearby live market',[4,4,4,4],['Germany live','Mexico, Brazil, Chile live','Germany and Italy live','UAE live']],
    ['Little product work needed',[3,4,4,2],['Voice tuning only','Contact rules only','Reuse the German agent','Call limits; staff must be Saudi']]];

export const RISKS=[
    ['Poland','Polish voice quality on real collections calls','Murphy\'s published pilots are anonymised and none is Polish [1]. Mitigation: a 90-day trial against the lender\'s own call team, on borrowers up to 30 days late, before any scale-up, like Murphy\'s tier-1 Spanish bank pilot [1].','Med','High'],
    ['Poland','Erste Bank Polska is newly under Erste','Erste took control in Jan 2026 [8] and rebranded the bank in Apr 2026 [9]. Integrations often slow vendor decisions (my judgement). Mitigation: lead with Santander Consumer and Revolut, and approach Erste in H2 2027.','Med','Low'],
    ['Poland','New EU rules: say it\'s an AI, and offer easier terms first','Mostly helpful for Murphy. AI systems that talk to people must disclose they are AI from 2 Aug 2026, with fines up to €15M or 3% of turnover [18]. From 20 Nov 2026, under the new Consumer Credit Directive (CCD2), lenders must offer "reasonable forbearance", such as more time or easier terms, before taking legal action [19][20]. Murphy already discloses that it is an AI and runs affordability checks [1].','High','Low'],
    ['Colombia','Ley 2300 ("Dejen de fregar") contact limits','Once a debtor is reached, they can\'t be contacted through several channels in the same week or more than once a day. Calls are allowed Mon–Fri 7am–7pm and Sat 8am–3pm, never on Sundays or holidays, and only on channels the debtor authorised. Personal references can\'t be contacted [24]. The Constitutional Court upheld the law in 2024 [25]. Mitigation: make it the pitch. Fewer allowed attempts make each call that reaches the actual borrower more valuable, which is what Murphy\'s contact strategy is built for [1].','High','Med'],
    ['Colombia','Fast-moving local AI vendors','Callbook AI joined Y Combinator in 2026 [27] and will likely compete on price. Mitigation: sell to the largest banks and Revolut, which need a record of every call and the option to run the software on their own servers [1].','Med','Med'],
    ['Austria','The late-loan figure is a stand-in','The 3.0% is the share of all bank loans that have gone bad [65]; I couldn\'t confirm a figure for consumer loans alone. Exhibit 3 shows how low the consumer figure could go before Austria drops out. Mitigation: ask Santander Consumer Bank Austria for its arrears data before committing any spend.','Med','Med'],
    ['Austria','A small pool','Austria’s estimated pool is about 30% of Poland’s in the recalculated base case. It only works because the German team serves it (Exhibit 8). Mitigation: no local office; one account lead.','High','Low'],
    ['Austria','Digital collectors already in place','PAIR Finance has sold digital collections in Austria since 2021 [70], and KSV1870 offers digital tools [80]. Mitigation: sell voice for lenders\' own early arrears, where messaging-led tools don\'t call.','Med','Med'],
    ['Saudi Arabia','Central bank (SAMA) limits on calls','Collection calls are capped at ten per 30 days per financing product, must happen in official working hours, and must be recorded, with the caller identified [34]. That limits how much an AI agent can add.','High','Med'],
    ['Saudi Arabia','Politics of automating jobs reserved for nationals','Customer-service roles, including outsourced ones, must be 100% held by Saudi nationals ("Saudization") [36]. If pursued, position Murphy as supporting Saudi teams, not replacing them.','Med','High'],
    ['Saudi Arabia','Not enough delinquency to collect','Only 0.9% of loans have gone bad (an all-loan stand-in) [33] and consumer lending grew just 0.3% [32], so there is little to collect, whatever Murphy does. This is structural.','High','High']];

export const DIM=[['market','Market',30,[4,3,2,2]],['competition','Competition',20,[3,3,3,4]],['fit','Company fit',25,[4,4,5,3]],['finance','Financials',15,[4,3,3,1]],['risk','Risk (5 = safest)',10,[4,3,4,3]]];

export const PH=[
    ['Nov – Dec 2026','Prepare','Make the product Polish',[['Voice','Train the AI on Polish speech using recorded collections calls from a partner lender.'],['Rules','EU data protection (GDPR), telling borrowers they\'re speaking to an AI [18], offering easier terms before legal action [20], and Polish calling rules.'],['Pilot terms','Pre-agree terms with Santander Consumer Bank Polska [10] through Murphy\'s Santander relationship [2].']]],
    ['Q1 2027','Prove','90-day paid trial against the lender\'s own team',[['Scope','Borrowers up to 30 days late, split between Murphy and the lender\'s own call team, as in Murphy\'s Spanish bank pilot [1].'],['Success bar','Recovers at least as much as the lender\'s own team · 100% of calls pass compliance QA · cost per złoty collected down ≥40% (targets I set).'],['Hiring','A Warsaw country lead and two deployment engineers, only after day 45 if the bar is being met.']]],
    ['Q2 2027','Convert','First contract, second client',[['Contract','Convert the pilot into production.'],['Second client','Revolut\'s Polish loan book [12], plus one BNPL or consumer-finance lender.'],['Agencies','A sign-up-yourself version for small collection agencies (about 9,000, 96% with fewer than 10 staff) [17].']]],
    ['H2 2027','Scale','3–5 lenders live, Poland covering its own costs',[['Target','About 2% of the Polish pool, roughly $3M a year in revenue, which covers the entry team (Exhibit 8).'],['Next banks','Approach Erste Bank Polska [9] once its integration settles.'],['Template','Reuse Poland as the template for neighbouring EU markets.']]]];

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
    ['Model outputs','Pool, contribution, break-even','Exhibit 8','Code',fix+' recomputed; Poland pool $203M → $146M; cumulative $7.4M → $3.8M'],
    ['Screen: household debt and GDP','IMF household debt % of GDP; 2026 GDP and GDP per capita','[55][56][57]','Full read',ok+' 24 countries'],
    ['Screen: bank NPL ratios','CEIC cross-country table; Greece 3.4% NPE; Turkey 2.7%','[58][59][60]','Full read',ok+' dates shown in Exhibit 2'],
    ['Screen: client footprints','Santander consumer units (PL, AT, Nordics, GR); BBVA (CO, PE, TR); Revolut loans (IE, PL, RO)','[10][31][61][62][63][66][81][82]','Full read',fix+' Romania was scored as a Santander market; now Revolut only (1 point)'],
    ['Austria consumer book','€18,824M (Sep 2026); €17,821M (Dec 2025)','[64]','Full read',ok+' OeNB statistical table'],
    ['Austria delinquency signal','NPL ratio "stabilised at 3%" (2025)','[65]','Full read',ok+' all-loan ratio, used as a proxy; matches CEIC 3.0% [58]'],
    ['Santander Consumer Bank Austria','€3.75bn book; 397,000 customers; 550+ staff; 29 branches','[66]','Full read',ok],
    ['Austrian private bankruptcies','4,728 in H1 2026, +5%; liabilities €675M','[67]','Full read',ok+' preliminary KSV1870 figures'],
    ['Austrian collection rules','Licensed trade; Inkasso-VO fee caps (BGBl. 141/1996)','[68]','Secondary',ok+' official legal database blocks automated reading'],
    ['Austrian call-consent rule','Consent needed for advertising calls','[69]','Full read',ok+' collections calls are not advertising (my reading; not legal advice)'],
    ['Austrian competitors','PAIR Finance (Vienna, 2021); KSV1870; Famulor','[70][71][80]','Full read',ok],
    ['Stage-2 books: IE, GR, DK, FI','€14.8bn; €8.8bn; DKK 122.2bn; €28.0bn','[74][76][77][79]','Secondary',ok+' central-bank series via data sites; Finland is Mar 2025, the latest found'],
    ['Stage-2 signals: IE, GR','2.0% consumer NPL (2023); 8.6% household NPL (H1 2026)','[75][78]','Full read',ok+' no consumer-only figure found for AT, DK, FI'],
    ['EUR and DKK rates','EUR 1.1145 USD (29 Oct); DKK 7.4755 per EUR (16 Sep)','[72][73]','Full read',ok],
    ['Price index','√(GDP per capita ÷ Poland), cap 1.5','[57]','Code',fix+' was set by judgement; Saudi Arabia 1.2 → 1.1, pool $66M → $60M'],
    ['Denmark housing debt','DKK 2,076bn (May 2026)','[83]','Full read',ok+' explains why Denmark falls in stage 2'],
    ['India','Dropped from shortlist','Exhibit 3','Code',rm+' ranks 9th of 9 in stage 2 (ability 1 of 8); replaced by Austria']];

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
    ['54','ThePrint: rupee closes at 94.91 per dollar (19 Oct 2026)','https://theprint.in/economy/rupee-falls-2-paise-to-close-at-94-91-against-us-dollar/3076271/'],
    ['55','Wikipedia: list of countries by household debt (IMF data)','https://en.wikipedia.org/wiki/List_of_countries_by_household_debt'],
    ['56','Wikipedia: list of countries by GDP, nominal (IMF 2026 estimates)','https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)'],
    ['57','Wikipedia: list of countries by GDP per capita, nominal (IMF 2026 estimates)','https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)_per_capita'],
    ['58','CEIC: non-performing loans ratio, cross-country table','https://ceicdata.com/en/indicator/poland/non-performing-loans-ratio'],
    ['59','Naftemporiki: Greek banks\' NPE ratio, Q1 2026','https://www.naftemporiki.gr/english/2130483/greek-banks-narrowing-the-gap-with-europe-the-strategic-assets-placing-them-at-the-forefront/'],
    ['60','BBVA Research: Türkiye Banking Sector Outlook, July 2026','https://www.bbvaresearch.com/wp-content/uploads/2026/07/Turkiye_Banking_Sector_Outlook_July2026.pdf'],
    ['61','Revolut Help: countries where Revolut offers credit products','https://help.revolut.com/help/more/question-credit-eligible-countries/'],
    ['62','Santander Consumer Bank AS: company presentation Q1 2026 (Norway, Sweden, Denmark, Finland)','https://www.santanderconsumer.no/siteassets/h-49b6ad/om-oss/investor-relations/company-presentation/scb-as-company-presentation-q1-2026-final.pdf'],
    ['63','Santander: Santander Consumer Finance begins operations in Greece (May 2021)','https://www.santander.com/en/press-room/press-releases/2021/05/santander-consumer-finance-begins-operations-in-greece'],
    ['64','OeNB: loans to households by purpose (consumer loans €18,824M, Sep 2026)','https://www.oenb.at/isawebstat/stabfrage/createReport?lang=EN&report=1.5.13'],
    ['65','OeNB: Financial Stability Report 51 (2026), consolidated NPL ratio 3.0% in 2025','https://www.oenb.at/daten-und-forschung/publikationen/publikationsreihen/oenb-report/financial-stability-report/2026/financial-stability-report-51.html'],
    ['66','Santander Consumer Bank Austria: 2025 results (1 Apr 2026)','https://www.santanderconsumer.at/storage/3571/pa_20260401_jahresergebnis2025.pdf'],
    ['67','KSV1870: private bankruptcies, first half of 2026','https://www.ksv.at/KSV1870_Privatkonkurse_1HJ_2026'],
    ['68','RecordingLaw: Austrian collection fee caps (Inkasso-VO, BGBl. 141/1996), Jul 2026','https://www.recordinglaw.com/austria/debt-law/debt-collection/'],
    ['69','Austrian Federal Ministry (BMWKMS): unsolicited messages (advertising calls need consent)','https://www.bmwkms.gv.at/en/topics/telecom-and-postal-services/telecommunications-law-and-policy/Unsolicited-messages.html'],
    ['70','PAIR Finance: starts in Austria (15 Sep 2021)','https://pairfinance.com/en/newsroom/pressreleases/pair-finance-starts-in-austria'],
    ['71','Famulor: AI voice agent for debt collection, compliance playbook (9 Oct 2026)','https://www.famulor.io/de/blog/ai-voice-agent-for-debt-collection-compliance-playbook'],
    ['72','Pound Sterling Live: EUR/USD daily history 2026 (29 Oct mid 1.1145)','https://www.poundsterlinglive.com/history/EUR-USD-2026'],
    ['73','Banca d\'Italia: euro reference rates, 16 Sep 2026 (DKK 7.4755)','https://www.bancaditalia.it/compiti/operazioni-cambi/cambio/cambi_rif_20260916'],
    ['74','Financer.dk, citing Danmarks Nationalbank (DNPUDDK1): consumer lending DKK 122.2bn, May 2026','https://financer.dk/laan/statistik-forbrugslan-danmark/'],
    ['75','Central Bank of Ireland: overview of the non-mortgage consumer credit market (Mar 2024)','https://centralbank.ie/docs/default-source/publications/financial-stability-notes/overview-of-non-mortgage-consumer-credit-market-in-ireland.pdf'],
    ['76','Trading Economics, citing the Central Bank of Ireland: consumer credit, Aug 2026','https://tradingeconomics.com/ireland/consumer-credit'],
    ['77','Trading Economics, citing the Bank of Greece: consumer credit, Sep 2026','https://tradingeconomics.com/greece/consumer-credit'],
    ['78','Greek City Times, citing the Bank of Greece FSR: household NPL ratio 8.6% (25 Oct 2026)','https://greekcitytimes.com/2026/10/25/greek-banks-profits-bad-loans-2026'],
    ['79','Bank of Finland via STT Info: households\' consumer credit €28.0bn (1 Jul 2025)','https://www.sttinfo.fi/tiedote/71299645/kotitalouksilla-runsaasti-kulutusluottoja-kasvuvauhti-hidastunut?lang=fi'],
    ['80','Trending Topics: KSV1870 collections and PSD2 account check (Sep 2023)','https://www.trendingtopics.eu/ksv1870-inkasso-neu-mit-esg-faktor/'],
    ['81','BBVA Perú: Moody\'s Local rating report, Jun 2026','https://www.bbva.pe/content/dam/public-web/peru/documents/personas/inversiones/Moodys-Local-Jun-26.pdf'],
    ['82','BBVA: 2Q26 report, business areas, Turkey (Garanti BBVA)','https://shareholdersandinvestors.bbva.com/informes/2q26-report-business-areas-turkey/'],
    ['83','Danmarks Nationalbank: Danes\' housing debt is increasing (26 Jun 2026; DKK 2,076bn, May 2026)','https://www.nationalbanken.dk/en/news-and-knowledge/data-and-statistics/banking-and-mortgage-lending/lending/20260626-danes-housing-debt-is-increasing-in-both-banks-and-mortgage-credit-institutions']];

// Screen inputs (Exhibits 2–3); both tables are generated from these inputs.

// Full screen detail for screening.html: one record per country (24), with stage-1 inputs, ability-to-win reasons and sources, and sourced stage-2 inputs for the top nine.
export const SCREEN_DETAIL=[
  {
    "code": "PL",
    "name": "Poland",
    "hhDebtPctGDP": 23.64,
    "gdpUSDm": 1133088,
    "gdpPerCapitaUSD": 31186,
    "bankNPL": 4.5,
    "nplDate": "Jun 2026",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Bank Polska [10]; Revolut lends [12]"
      ],
      "neighbour": [
        2,
        "Germany"
      ]
    },
    "stage2": {
      "signal": 0.051,
      "signalLabel": "5.1% consumer stage 3 (KNF, Jun 2026)",
      "proxy": false,
      "bookSource": "[5]",
      "signalSource": "[5]",
      "bookLabel": "PLN 237.6bn · bank consumer loans, Jun 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 237.6,
      "bookCurrency": "PLN"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "RO",
    "name": "Romania",
    "hhDebtPctGDP": 10.83,
    "gdpUSDm": 470091,
    "gdpPerCapitaUSD": 24742,
    "bankNPL": 2.7,
    "nplDate": "Nov 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        1,
        "Revolut lends [61]"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "CZ",
    "name": "Czechia",
    "hhDebtPctGDP": 32.61,
    "gdpUSDm": 427953,
    "gdpPerCapitaUSD": 39614,
    "bankNPL": 1.6,
    "nplDate": "Nov 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        2,
        "Germany"
      ]
    },
    "hhDebtDate": "2022",
    "hhDebtSource": "[55]"
  },
  {
    "code": "GR",
    "name": "Greece",
    "hhDebtPctGDP": 41.79,
    "gdpUSDm": 304627,
    "gdpPerCapitaUSD": 29413,
    "bankNPL": 3.4,
    "nplDate": "Q1 2026 (NPE, Naftemporiki)",
    "nplSource": "[59]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Finance Greece [63]"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "stage2": {
      "signal": 0.086,
      "signalLabel": "8.6% household NPL (BoG, H1 2026)",
      "proxy": true,
      "bookSource": "[77]",
      "signalSource": "[78]",
      "bookLabel": "€8.9026bn · consumer credit, Sep 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 8.9026,
      "bookCurrency": "EUR"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "AT",
    "name": "Austria",
    "hhDebtPctGDP": 44.35,
    "gdpUSDm": 616896,
    "gdpPerCapitaUSD": 67020,
    "bankNPL": 3,
    "nplDate": "Jun 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "German (live in Germany)"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Bank Austria [66]"
      ],
      "neighbour": [
        2,
        "Germany, Italy"
      ]
    },
    "stage2": {
      "signal": 0.03,
      "signalLabel": "3.0% all-loan NPL (proxy)",
      "proxy": true,
      "bookSource": "[64]",
      "signalSource": "[65]",
      "bookLabel": "€18.824bn · bank consumer loans, Sep 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 18.824,
      "bookCurrency": "EUR"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "BE",
    "name": "Belgium",
    "hhDebtPctGDP": 58.55,
    "gdpUSDm": 772699,
    "gdpPerCapitaUSD": 64773,
    "bankNPL": 0.2,
    "nplDate": "Sep 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "French and Dutch"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Bank Belgium"
      ],
      "neighbour": [
        2,
        "France, Germany, Netherlands [1]"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "IE",
    "name": "Ireland",
    "hhDebtPctGDP": 27.43,
    "gdpUSDm": 709972,
    "gdpPerCapitaUSD": 127837,
    "bankNPL": 1,
    "nplDate": "Mar 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "English (live in UK, US, Australia)"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        1,
        "Revolut lends [61]"
      ],
      "neighbour": [
        2,
        "UK (Northern Ireland)"
      ]
    },
    "stage2": {
      "signal": 0.02,
      "signalLabel": "2.0% bank consumer NPL (CBI, Sep 2023)",
      "proxy": true,
      "bookSource": "[76]",
      "signalSource": "[75]",
      "bookLabel": "€14.767bn · consumer credit, Aug 2026",
      "oldBook": false,
      "oldSignal": true,
      "bookLocalBn": 14.767,
      "bookCurrency": "EUR"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "SE",
    "name": "Sweden",
    "hhDebtPctGDP": 83.43,
    "gdpUSDm": 745081,
    "gdpPerCapitaUSD": 69244,
    "bankNPL": 0.4,
    "nplDate": "Sep 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Bank Sweden [62]"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "NO",
    "name": "Norway",
    "hhDebtPctGDP": 86.47,
    "gdpUSDm": 651712,
    "gdpPerCapitaUSD": 115188,
    "bankNPL": 0.4,
    "nplDate": "2022",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        1,
        "EEA / aligned"
      ],
      "client": [
        2,
        "Santander Consumer Bank AS [62]"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "DK",
    "name": "Denmark",
    "hhDebtPctGDP": 88.36,
    "gdpUSDm": 499354,
    "gdpPerCapitaUSD": 82713,
    "bankNPL": 1.6,
    "nplDate": "Jun 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Bank Denmark (branch) [62]"
      ],
      "neighbour": [
        2,
        "Germany"
      ]
    },
    "stage2": {
      "signal": 0.016,
      "signalLabel": "1.6% all-loan NPL (proxy)",
      "proxy": true,
      "bookSource": "[74]",
      "signalSource": "[58]",
      "bookLabel": "DKK 122.2bn · consumer lending, May 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 122.2,
      "bookCurrency": "DKK"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "FI",
    "name": "Finland",
    "hhDebtPctGDP": 64.1,
    "gdpUSDm": 338564,
    "gdpPerCapitaUSD": 60156,
    "bankNPL": 1.4,
    "nplDate": "Sep 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        2,
        "Santander Consumer Finance Finland [62]"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "stage2": {
      "signal": 0.014,
      "signalLabel": "1.4% all-loan NPL (proxy)",
      "proxy": true,
      "bookSource": "[79]",
      "signalSource": "[58]",
      "bookLabel": "€28.0bn · consumer credit, all lenders, Mar 2025",
      "oldBook": true,
      "oldSignal": false,
      "bookLocalBn": 28,
      "bookCurrency": "EUR"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "CH",
    "name": "Switzerland",
    "hhDebtPctGDP": 126.45,
    "gdpUSDm": 1135739,
    "gdpPerCapitaUSD": 124478,
    "bankNPL": 0.8,
    "nplDate": "2023",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "German, French, Italian"
      ],
      "rules": [
        1,
        "EEA / aligned"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        2,
        "Germany, France, Italy"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "HU",
    "name": "Hungary",
    "hhDebtPctGDP": 16.83,
    "gdpUSDm": 265911,
    "gdpPerCapitaUSD": 27884,
    "bankNPL": 1.6,
    "nplDate": "Sep 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        2,
        "EU rules"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "CO",
    "name": "Colombia",
    "hhDebtPctGDP": 27.15,
    "gdpUSDm": 572735,
    "gdpPerCapitaUSD": 10726,
    "bankNPL": 4,
    "nplDate": "Nov 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "Spanish (live in Latin America)"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        2,
        "BBVA Colombia [31]"
      ],
      "neighbour": [
        2,
        "Brazil"
      ]
    },
    "stage2": {
      "signal": 0.05,
      "signalLabel": "5.0% consumer past due >30 days (SFC via Ciclo de Riesgo, Mar 2026)",
      "proxy": false,
      "bookSource": "[21]",
      "signalSource": "[21]",
      "bookLabel": "COP 223.6tn · consumer loans, Mar 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 223594.8,
      "bookCurrency": "COP"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "PE",
    "name": "Peru",
    "hhDebtPctGDP": 16.98,
    "gdpUSDm": 399593,
    "gdpPerCapitaUSD": 11498,
    "bankNPL": 2.9,
    "nplDate": "Dec 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "Spanish (live in Latin America)"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        2,
        "BBVA Perú [81]"
      ],
      "neighbour": [
        2,
        "Brazil, Chile"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "UY",
    "name": "Uruguay",
    "hhDebtPctGDP": null,
    "gdpUSDm": 96092,
    "gdpPerCapitaUSD": 27339,
    "bankNPL": null,
    "nplDate": "n/a",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "Spanish"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        2,
        "Brazil, Argentina"
      ]
    },
    "hhDebtDate": "Unavailable",
    "hhDebtSource": "[55]"
  },
  {
    "code": "CA",
    "name": "Canada",
    "hhDebtPctGDP": 102.21,
    "gdpUSDm": 2490256,
    "gdpPerCapitaUSD": 60105,
    "bankNPL": 0.7,
    "nplDate": "Sep 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "English and French"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        2,
        "US"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "SA",
    "name": "Saudi Arabia",
    "hhDebtPctGDP": 32.68,
    "gdpUSDm": 1343346,
    "gdpPerCapitaUSD": 36577,
    "bankNPL": 1.1,
    "nplDate": "Sep 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "Arabic (live in UAE)"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        2,
        "UAE"
      ]
    },
    "stage2": {
      "signal": 0.009,
      "signalLabel": "0.9% NPL, 10 largest banks (A&M)",
      "proxy": true,
      "bookSource": "[32]",
      "signalSource": "[33]",
      "bookLabel": "SAR 481.1bn · bank consumer loans, Q1 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 481.1,
      "bookCurrency": "SAR"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "TR",
    "name": "Turkey",
    "hhDebtPctGDP": 10.91,
    "gdpUSDm": 1817987,
    "gdpPerCapitaUSD": 21079,
    "bankNPL": 2.7,
    "nplDate": "May 2026 (BBVA Research)",
    "nplSource": "[60]",
    "ability": {
      "language": [
        0,
        "Not a language Murphy displays"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        2,
        "Garanti BBVA [82]"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "EG",
    "name": "Egypt",
    "hhDebtPctGDP": 7.3,
    "gdpUSDm": 442886,
    "gdpPerCapitaUSD": 4024,
    "bankNPL": 2.1,
    "nplDate": "Jun 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "Arabic"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "Q3 2019 (IIF)",
    "hhDebtSource": "[55]"
  },
  {
    "code": "MA",
    "name": "Morocco",
    "hhDebtPctGDP": 26.45,
    "gdpUSDm": 195632,
    "gdpPerCapitaUSD": 5141,
    "bankNPL": 8,
    "nplDate": "Dec 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "Arabic and French"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "ZA",
    "name": "South Africa",
    "hhDebtPctGDP": 33.92,
    "gdpUSDm": 489083,
    "gdpPerCapitaUSD": 7659,
    "bankNPL": 4.8,
    "nplDate": "Nov 2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "English"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "IN",
    "name": "India",
    "hhDebtPctGDP": 39.16,
    "gdpUSDm": 4060207,
    "gdpPerCapitaUSD": 2749,
    "bankNPL": 2.2,
    "nplDate": "2025",
    "nplSource": "[58]",
    "ability": {
      "language": [
        1,
        "Hindi listed; many other languages needed"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "stage2": {
      "signal": 0.017,
      "signalLabel": "1.7% retail GNPA (RBI FSR)",
      "proxy": true,
      "bookSource": "[41]",
      "signalSource": "[42]",
      "bookLabel": "₹19.9 lakh cr · personal loans and cards, Mar 2026",
      "oldBook": false,
      "oldSignal": false,
      "bookLocalBn": 19900,
      "bookCurrency": "INR"
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  },
  {
    "code": "NZ",
    "name": "New Zealand",
    "hhDebtPctGDP": 91.61,
    "gdpUSDm": 273395,
    "gdpPerCapitaUSD": 51043,
    "bankNPL": 0.5,
    "nplDate": "Dec 2017",
    "nplSource": "[58]",
    "ability": {
      "language": [
        2,
        "English"
      ],
      "rules": [
        0,
        "New rulebook"
      ],
      "client": [
        0,
        "None found"
      ],
      "neighbour": [
        0,
        "None"
      ]
    },
    "hhDebtDate": "2023",
    "hhDebtSource": "[55]"
  }
];

// Calculate at full precision; round only when rendering. EUR is USD/EUR;
// DKK is DKK/EUR; PLN, COP, SAR and INR are local currency/USD.
export const priceIndexOf = r => Math.min(1.5, Math.sqrt(r.gdpPerCapitaUSD / SCREEN_DETAIL.find(x => x.code === 'PL').gdpPerCapitaUSD));
export const usdBookBn = s => s.bookCurrency === 'EUR' ? s.bookLocalBn * FX.EUR
  : s.bookCurrency === 'DKK' ? s.bookLocalBn / FX.DKK * FX.EUR
  : s.bookLocalBn / FX[s.bookCurrency];
SCREEN_DETAIL.filter(r => r.stage2).forEach(r => Object.defineProperties(r.stage2, {
  bookUSDbn: {enumerable: true, get: () => usdBookBn(r.stage2)},
  price: {enumerable: true, get: () => priceIndexOf(r)},
}));

// Entry-team costs ($M, Y1–Y3) are author assumptions. Book, signal and price come from the screen inputs.
const ENTRY_COSTS={"PL":[1.6,1.8,2],"CO":[1,1.2,1.4],"AT":[0.5,0.6,0.7],"SA":[2.2,2.4,2.6]};
export const C=Object.fromEntries(ORDER.map(code=>{
  const r=SCREEN_DETAIL.find(r=>r.code===code), s=r.stage2;
  return [code,{name:r.name,book:s.bookUSDbn*1e9,stress:s.signal,price:s.price,cost:ENTRY_COSTS[code],sig:s.signalLabel}];
}));

// Convenience aliases
export const COUNTRIES = C;
export const SOURCES = SRC;
