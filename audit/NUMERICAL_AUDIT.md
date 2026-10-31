# Numerical audit — 31 October 2026

All amounts below are USD millions unless stated otherwise. This audit recomputes the model; it is not a certification of every external source or of the author’s assumptions.

## Recomputed base case

| Market | Annual fee pool | Three-year contribution | Y3 run-rate break-even share | Y3 average share for cumulative break-even |
| --- | ---: | ---: | ---: | ---: |
| Poland | 145.51 | 3.77 | 1.96% | 2.95% |
| Colombia | 97.57 | 2.55 | 2.05% | 2.93% |
| Austria | 43.73 | 0.96 | 2.29% | 3.27% |
| Saudi Arabia | 59.27 | -3.47 | 6.27% | 9.64% |

### Reconciled display ledgers

The following tables use integer $000 units, shown as $M with three decimals. Each year’s gross profit rounds after applying the 70% margin to displayed revenue. Entry costs subtract exactly, and totals sum the displayed years. Minor differences from full-precision model values above are rounding only.

#### Poland

| $M | Y1 | Y2 | Y3 | Total |
| --- | ---: | ---: | ---: | ---: |
| Revenue | 1.455 | 4.365 | 7.276 | 13.096 |
| Gross profit | 1.019 | 3.056 | 5.093 | 9.168 |
| Entry costs | −1.600 | −1.800 | −2.000 | −5.400 |
| Contribution | −0.581 | 1.256 | 3.093 | 3.768 |

#### Colombia

| $M | Y1 | Y2 | Y3 | Total |
| --- | ---: | ---: | ---: | ---: |
| Revenue | 0.976 | 2.927 | 4.879 | 8.782 |
| Gross profit | 0.683 | 2.049 | 3.415 | 6.147 |
| Entry costs | −1.000 | −1.200 | −1.400 | −3.600 |
| Contribution | −0.317 | 0.849 | 2.015 | 2.547 |

#### Austria

| $M | Y1 | Y2 | Y3 | Total |
| --- | ---: | ---: | ---: | ---: |
| Revenue | 0.437 | 1.312 | 2.187 | 3.936 |
| Gross profit | 0.306 | 0.918 | 1.531 | 2.755 |
| Entry costs | −0.500 | −0.600 | −0.700 | −1.800 |
| Contribution | −0.194 | 0.318 | 0.831 | 0.955 |

#### Saudi Arabia

| $M | Y1 | Y2 | Y3 | Total |
| --- | ---: | ---: | ---: | ---: |
| Revenue | 0.593 | 1.778 | 2.964 | 5.335 |
| Gross profit | 0.415 | 1.245 | 2.075 | 3.735 |
| Entry costs | −2.200 | −2.400 | −2.600 | −7.200 |
| Contribution | −1.785 | −1.155 | −0.525 | −3.465 |


Values here are rounded summaries of the full-precision calculation. The site’s P&L tables use a separately disclosed integer $000 ledger so displayed arithmetic reconciles; chart/headline/CSV outputs use full precision. The raw 45-digit Decimal results are in [recalculated.json](recalculated.json).

## Corrections made

- Removed intermediate rounding of GDP-based price indices in stage 2 and the financial model. For example, Austria’s index is approximately 1.465961, not a calculation input of 1.5.
- Replaced all 24 GDP inputs with the retrieved 2026 IMF-estimate column. Kept observation years explicit: most debt/GDP ratios are 2023, Czechia 2022, and Egypt IIF Q3 2019. Ireland’s ratio is 27.43% for 2023, replacing 25.09% from 2022. Uruguay has no ratio; it is excluded for missing data rather than a proven debt balance below the floor.
- Used the latest OeNB observation, €18.824bn for September 2026, confirmed in the raw table on 31 October 2026 (an earlier pass could only read July’s €18.239bn). December-to-September growth is 5.63%. Greece’s stage-2 book uses September 2026 (€8.9026bn), and Poland’s stage-1 bank NPL uses CEIC’s 4.5% for June 2026.
- Matched Colombia’s book and delinquency to March 2026: 28.6% of COP 781.8tn and a 5.0% >30-day consumer signal. The previous August 4.9% figure was not readable during this review. The book is an estimate derived from a rounded category share.
- Recomputed all nine stage-2 books from local-currency amounts and explicitly quoted FX conventions. EUR amounts multiply by USD/EUR; DKK converts through EUR; other currencies divide by local/USD.
- Corrected an earlier replacement that had put Denmark’s break point in Austria’s 3.0% proxy sentence.
- Corrected table wiring: stage 1 now contains all 24 countries, and stage 2 contains nine calculated rows. The earlier stage-2 renderer targeted the stage-1 body while the visible stage-2 table retained static numbers.
- Removed stale break-point claims in country entry triggers. Austria falling below its threshold and Ireland independently overtaking Saudi Arabia are separate counterfactuals.
- Marked Saudi, Greek, Indian and inherited Irish signals as proxies. A bank/all-loan/household ratio is not an exact consumer-only delinquency measurement for the modeled book.
- Distinguished year-3 run-rate break-even from cumulative three-year break-even. Positive contribution is no longer described as cash-flow payback. Shares are annual averages.
- Stated 79% collection as an author assumption; the exact midpoint of a 76–81% range is 78.5%, not 79%. The assumption itself remains 79%.
- Made displayed score weights sum to 100.0% whenever a positive weight is set. Zero weights have no ranking; ties are reported as ties.
- Replaced fixed numerical comparisons with computed ratios, updated the source count, and clarified the 2027 operating year versus late-2026 preparation.

## Formula and assumptions

Annual fee pool = USD consumer book × delinquency signal × flow multiplier × collection rate × success fee × price index. The multiplier of 2 is an assumed stock-to-flow conversion; it is not observed annual collections volume. Price index = min(1.5, sqrt(GDP per capita / Poland GDP per capita)), without intermediate rounding. The success fee is the Poland-equivalent rate before this price adjustment.

Base fee 3%, flow multiplier 2, collection rate 79%, gross margin 70%, year-3 average share 5%, annual share ramp 0.2 / 0.6 / 1.0 of that share. Entry-team costs are author assumptions. Annual contribution = revenue × margin − entry-team cost. Cumulative contribution excludes capex, financing, taxes and discounting.

Year-3 run-rate break-even = Y3 cost / (annual pool × gross margin). Cumulative break-even Y3 share = sum of three-year costs / (annual pool × margin × sum of ramp factors).

## Recomputed screening

15 stage-1 survivors plus nine knock-outs = 24 countries. Nine countries have researched stage-2 data; four are shortlisted. The resulting shortlist remains Poland, Colombia, Austria and Saudi Arabia. Stage-1 rankings change after updating GDP estimates: Finland is eighth, Greece ninth; Romania is last.

| Stage-2 rank | Market | USD book (bn) | Price index | Annual fee pool | Score |
| ---: | --- | ---: | ---: | ---: | ---: |
| 1 | Poland | 60.193043 | 1.000000 | 145.51 | 0.875000 |
| 2 | Colombia | 70.202229 | 0.586461 | 97.57 | 0.772473 |
| 3 | Austria | 20.979348 | 1.465961 | 43.73 | 0.691585 |
| 4 | Saudi Arabia | 128.293333 | 1.082989 | 59.27 | 0.519584 |
| 5 | Ireland | 16.457822 | 1.500000 | 23.40 | 0.468674 |
| 6 | Greece | 9.921948 | 0.971158 | 39.28 | 0.414027 |
| 7 | Denmark | 18.218434 | 1.500000 | 20.73 | 0.375000 |
| 8 | Finland | 31.206000 | 1.388864 | 28.76 | 0.334065 |
| 9 | India | 209.672321 | 0.296898 | 50.16 | 0.289271 |

### Single-signal entry thresholds

Each threshold holds the other inputs at base and varies only the named stage-2 signal. Labels round to two percentage decimals; membership tests bracket the unrounded threshold.

- Austria: 1.24%.
- Ireland: 2.44%.
- Finland: 2.89%.
- Denmark: 2.90%.
- India: 4.17%.
- Greece: 12.98%.

## Scorecard and fit

Weights 30 + 20 + 25 + 15 + 10 = 100%. These weights and all dimension scores are author judgements; changing the arithmetic does not validate their commercial assumptions.

- PL: weighted score 3.80 / 5; fit average 3.4 / 4.
- AT: weighted score 3.30 / 5; fit average 3.8 / 4.
- CO: weighted score 3.25 / 5; fit average 3.4 / 4.
- SA: weighted score 2.60 / 5; fit average 2.6 / 4.

## Independent verification

Python Decimal uses 45-digit precision and does not import the JavaScript calculations. 30,183 comparisons pass at absolute tolerance 1e-9 across all 1,881 financial slider combinations, the base 24-country screen, fit, scorecard and six break points. Unit tests separately exercise all 784 primary screen combinations, all 161,051 scorecard weight combinations, each horizon’s zero-profit break-even identity, and displayed P&L row/column totals across the financial grid.

Commands: `npm run audit`, `npm test`, `npm run build`, `npm run test:static`, `npm run test:browser`. Regenerate this report with `node scripts/write-audit-report.mjs` after a successful audit.

## Source-review limits

Arithmetic consistency does not resolve source uncertainty. In particular, COP 3,185.01/USD was not independently corroborated; several stage-1 NPL observations, Ireland’s old rounded signal, Greece’s household proxy, India’s inherited bank proxy and Finland’s old book remain snapshots needing direct confirmation. Values were retained with explicit notes rather than invented replacements. The original research log is historical and contains superseded numbers.

The following notes apply only to this audit; “not rechecked” is not a statement that the source is wrong.

- **[1] [Murphy: company website (markets, languages, pilot results, product)](https://www.getmurphy.ai/)** — Rechecked: 14 named markets, pilot collection rates of 76–81%, and published cost/recovery comparisons. Pilot figures are company claims.
- **[2] [Murphy: Founder's Associate job posting (clients: Santander, Revolut, BBVA)](https://talent.seedcamp.com/companies/murphy-2/jobs/89336198-founder-s-associate)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[3] [Finovate: Murphy raises $15 million (Jul 2025)](https://finovate.com/spanish-ai-debt-collection-startup-murphy-raises-15-million/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[4] [Sifted: Murphy's $15m raise and fee model (Jul 2025)](https://sifted.eu/articles/ai-agents-debt-murphy)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[5] [KNF: Polish banking sector monthly data, June 2026 (consumer loans, stage 3)](https://www.knf.gov.pl/knf/pl/komponenty/img/Dane_sektora_bankowego_06_2026_99280.pdf)** — Rechecked visually: KNF PDF pages 20 and 22 show PLN 237.6bn consumer loans, 5.1% stage 3 and 12.1% yearly growth, June 2026.
- **[6] [Statista: Poland had the EU's highest NPL ratio (Mar 2026)](https://statista.com/statistics/896038/non-performing-bank-loans-in-western-europe)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[7] [EBA Risk Dashboard Q1 2026 (country NPL chart)](https://eba.europa.eu/sites/default/files/2026-06/67e6b7ed-66da-4c0d-953d-4e6842933598/EBA%20Dashboard%20-%20Q1%202026.pdf)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[8] [Erste Group: completes acquisition of Santander Bank Polska stake (9 Jan 2026)](https://www.erstegroup.com/en/news-media/press-releases/2026/01/09/erste-group-completes-acquisition-of-controlling-stake-in-santander-bank-polska)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[9] [money.pl: Santander Bank Polska becomes Erste Bank Polska (Apr 2026)](https://direct.money.pl/artykuly/porady/santander-zmienia-sie-w-erste-bank-polska-rebranding-przewodnik-klienta)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[10] [Zonebourse: Santander sole owner of Santander Consumer Bank in Poland (Jan 2026)](https://www.boursorama.com/bourse/actualites-amp/santander-finalise-la-cession-de-49-de-santander-bank-polska-e2cf37e9ce818c45876dbf6d34803654)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[11] [money.pl: Revolut has 5.2M customers in Poland (23 Jun 2026)](https://direct.money.pl/artykuly/porady/revolut-wyprzedzil-mbank-i-millennium-korzysta-z-niego-juz-5,2-mln-klientow-w-polsce)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[12] [Revolut Poland: personal loans](https://www.revolut.com/en-PL/personal-loans/5000-pln-loan/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[13] [KRUK announcement via Strefa Inwestorów: 2025 repayments PLN 3,920M](https://strefainwestorow.pl/wiadomosci/20260109/kruk-w-2025-roku-39-mld-zl-splat-i-22-mld-zl-inwestycji-w-portfele)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[14] [KRUK: Strategy for 2025–2029 (company release)](https://mfn.se/a/kruk/adoption-of-strategy-for-2025-2029)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[15] [SentiOne: KRUK voicebot case study (23% call volume reduction)](https://casestudies.com/company/sentione/case-study/23-call-volume-reduction-in-the-kruk-call-center-thanks-to-sentione-voicebot)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[16] [Antyweb: Lekta voicebots at a large Polish bank (Jan 2023)](https://antyweb.pl/halo-tu-voicebot)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[17] [InfobelPRO: debt collection agencies in Poland (registry-based directory)](https://www.infobelpro.com/companies/poland/debt-collection-agencies)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[18] [Cooley: EU AI Act transparency obligations take effect (Aug 2026)](https://www.cooley.com/news/insight/2026/2026-08-03-eu-ai-act-transparency-obligations-take-effect-2-august-2026)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[19] [Regulation Tomorrow: CCD II published; applies from 20 Nov 2026](https://www.regulationtomorrow.com/2023/10/published-in-oj-ccd-ii/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[20] [Directive (EU) 2023/2225, Article 35 (text)](https://lawplayer.com/eu/article/32023L2225/art_35)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[21] [Ciclo de Riesgo, citing SFC: Colombian loan portfolio, March 2026](https://cicloderiesgo.com/colombia/viviendo-el-credito/las-tres-miradas-de-la-calidad-de-cartera-marzo-2026-en-colombia-mora)** — Rechecked: 781.8tn total × rounded 28.6% consumer share; 5.0% consumer delinquency and 3.4% real growth, March 2026. This is a secondary account of SFC data.
- **[22] [El Tiempo, citing SFC: loans reach COP 803.4tn, August 2026 data (17 Oct 2026)](https://www.eltiempo.com/economia/los-prestamos-en-colombia-completan-16-meses-de-crecimiento-y-llegan-a-803-4-billones-tras-mas-de-dos-anos-de-caidas-segun-la-superfinanciera-3594206)** — Not readable in this audit. The model now uses matched March book and delinquency inputs from [21], rather than the previous August signal.
- **[23] [Acciones & Valores: Colombian financial system outlook (26 Jan 2026)](https://www.accivalores.com/wp-content/uploads/Indicadores-del-sistema-financiero-colombiano-2025-2026-1.pdf)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[24] [Ley 2300 de 2023 (official text, Colpensiones legal compilation)](https://normativa.colpensiones.gov.co/colpens/compilacion/docs/ley_2300_2023.htm)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[25] [Constitutional Court ruling C-278/24 upholding Ley 2300 (summary)](https://ambitojuridico.com/sites/default/files/2024-07/Com-Sent-C-278-24.pdf)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[26] [Reuters via AOL: Revolut wins Colombia bank licence, launch in 2027 (15 Sep 2026)](https://www.aol.com/articles/revolut-wins-colombia-bank-license-170017000.html)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[27] [La República: Callbook AI accepted by Y Combinator (23 Jun 2026)](https://larepublica.co/finanzas/la-startup-de-cobranzas-callbook-ai-fue-seleccionada-por-y-combinator-este-ano-4420994)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[28] [Emprendedores: Recordia AI voice agents for collections in Colombia (9 Mar 2026)](https://emprendedores.es/noticias-de-empresa/agentes-virtuales-de-voz-en-cobranzas-recordia-automatiza-recordatorios-seguimientos-y-acuerdos-de-pago/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[29] [Colektia: AI collections in Colombia](https://colektia.com/en/collection-agency-colombia)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[30] [Enter.co, citing SFC (Mar 2026): AI use by credit institutions](https://www.enter.co/otros/ia-para-cobrar-deudas-asi-funcionan-los-agentes-que-negocian-con-los-clientes/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[31] [BBVA: BBVA Colombia first-half 2026 results (18 Aug 2026)](https://www.bbva.com/es/co/economia-y-finanzas/bbva-colombia-registra-utilidades-record-por-769-000-millones-y-cierra-el-mejor-primer-semestre-de-su-historia-reciente/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[32] [SAMA: Key Economic Developments Q1 2026](https://www.sama.gov.sa/en-US/Publications/EconomicReports/DevelopmentReports/Key_Economic_Developments_Q1_2026-EN.pdf)** — Direct PDF timed out. SAR 481.1bn and 0.3% growth were corroborated by an Argaam report citing SAMA; direct primary confirmation remains outstanding.
- **[33] [Alvarez & Marsal: KSA Banking Pulse Q1 2026 (top 10 listed banks)](https://www.alvarezandmarsal.com/sites/default/files/2026-07/KSA_Pulse_Q1%2C2026_English.pdf)** — Rechecked: 0.9% is the all-loan NPL ratio for the top ten listed banks, not a consumer-only ratio. It is explicitly treated as a proxy.
- **[34] [SAMA Rulebook: Debt Collection Regulations for Individual Customers (6 Mar 2025)](https://rulebook.sama.gov.sa/en/node/10400)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[35] [SAMA Rulebook: quantitative principles of responsible lending (33.33% cap)](https://rulebook.sama.gov.sa/node/1971)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[36] [Argaam: 100% localization of customer-service jobs (20 Dec 2022)](https://www.argaam.com/en/article/articledetail/id/1610325)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[37] [SAMA: Tamara Finance licensed for consumer finance and BNPL (3 Mar 2025)](https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-1079.aspx)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[38] [SAMA: Tabby Finance licensed for BNPL (Nov 2025)](https://www.sama.gov.sa/en-US/News/Pages/news-1116.aspx)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[39] [Tamara careers: Collections Advisor, Riyadh](https://job-boards.eu.greenhouse.io/tamara/jobs/4895277101)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[40] [Arabian Business: SAMA keeps the riyal peg at 3.75 per dollar](https://www.arabianbusiness.com/currencies/446152-saudi-central-bank-affirms-commitment-to-currency-peg-against-dollar)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[41] [CRIF High Mark: How India Lends, March 2026](https://www.crifhighmark.com/media/6802/how-india-lends-report-may-2026.pdf)** — Rechecked: personal loans ₹16.5 lakh crore plus credit cards ₹3.4 lakh crore, March 2026. Their sum is ₹19.9 lakh crore = INR 19,900bn.
- **[42] [Policy Circle: RBI Financial Stability Report, June 2026 (GNPA figures)](https://www.policycircle.org/economy/rbi-financial-stability-report-loans/)** — Not readable in this audit. The inherited 1.7% bank unsecured-retail GNPA is retained as a proxy, not an exact match to the broader personal-loan/card book.
- **[43] [Kotak Neo: RBI FSR June 2026 (fintech share and delinquency of small loans)](https://www.kotakneo.com/news/regulations/rbi-financial-stability-report-bank-npas-below-2-percent-fy28/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[44] [Marcellus: RBI FSR June 2026 (SMA-1 rising)](https://marcellus.in/blogs/rbi-fsr-continues-to-sound-alarm-bells/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[45] [TaxUpdate: RBI Amendment Directions of 6 Aug 2026 on loan recovery](https://taxupdate.in/finance/843/rbi-loan-recovery-rules-2027-responsible-business-conduct-amendment-directions-6-august-2026-recovery-agents/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[46] [CorpLawUpdates: RBI Amendment Directions on recovery agents, 2026](https://www.corplawupdates.in/updates/rbi-amendment-directions-recovery-agents-loan-dues-2026)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[47] [Credgenics: $50M Series B (9 Aug 2023)](https://credgenics.com/credgenics-raises-50-mn-funding-in-series-b)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[48] [CB Insights: spocto (majority acquired by CredAvenue, Feb 2022)](https://www.cbinsights.com/investor/spocto-solutions)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[49] [CB Insights: Credgenics competitors (Mobicule, Saarthi.ai)](https://www.cbinsights.com/company/credgenics/financials)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[50] [CB Insights: DPDzero](https://www.cbinsights.com/company/creditmate/financials)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[51] [Global Law Experts: German agency contingency fees 10–35%](https://globallawexperts.com/debt-collection-agency-vs-lawyer-germany/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[52] [PAP: NBP average exchange rates, 29 Oct 2026 (USD 3.9473)](https://biznes.pap.pl/wiadomosci/gospodarka/tabela-kursow-srednich-nbp-nr-211anbp2026)** — Original page embedded its content. NBP’s 3.9473 PLN/USD for 29 October 2026 was corroborated by currency-rate reproductions; direct API access was unavailable.
- **[53] [Portafolio: Colombian TRM 3,185.01 (23 Oct 2026)](https://www.portafolio.co/economia/finanzas/precio-del-dolar-hoy-en-colombia-asi-cotiza-la-divisa-al-cierre-de-la-semana-504976)** — Not readable or independently corroborated in this audit. COP 3,185.01/USD is retained from the original snapshot and remains an input uncertainty.
- **[54] [ThePrint: rupee closes at 94.91 per dollar (19 Oct 2026)](https://theprint.in/economy/rupee-falls-2-paise-to-close-at-94-91-against-us-dollar/3076271/)** — Rechecked in the cited PTI search extract: INR 94.91/USD closing rate, 19 October 2026. Other fixing times can differ.
- **[55] [Wikipedia: list of countries by household debt (IMF data)](https://en.wikipedia.org/wiki/List_of_countries_by_household_debt)** — Compared all 24 records with the table: use 2023 IMF ratios, Czechia 2022, Egypt IIF Q3 2019, and no figure for Uruguay. Ireland corrected from 25.09% (2022) to 27.43% (2023).
- **[56] [Wikipedia: list of countries by GDP, nominal (IMF 2026 estimates)](https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal))** — Compared all 24 nominal-GDP inputs with the retrieved 2026 IMF-estimate column. These are estimates, not observed 2026 household-debt balances.
- **[57] [Wikipedia: list of countries by GDP per capita, nominal (IMF 2026 estimates)](https://en.wikipedia.org/wiki/List_of_countries_by_GDP_(nominal)_per_capita)** — Compared all 24 GDP-per-capita inputs with the retrieved 2026 IMF-estimate column. Price indices now retain full square-root precision in both stages.
- **[58] [CEIC: non-performing loans ratio, cross-country table](https://ceicdata.com/en/indicator/poland/non-performing-loans-ratio)** — Poland rechecked on CEIC’s country page: 4.5% in June 2026, now used instead of the 4.7% November 2025 snapshot. The cross-country table could not be read, so the other bank-NPL values and observation dates are retained snapshots; several are old.
- **[59] [Naftemporiki: Greek banks' NPE ratio, Q1 2026](https://www.naftemporiki.gr/english/2130483/greek-banks-narrowing-the-gap-with-europe-the-strategic-assets-placing-them-at-the-forefront/)** — Retained original Greek stage-1 NPE snapshot; not rechecked in this audit.
- **[60] [BBVA Research: Türkiye Banking Sector Outlook, July 2026](https://www.bbvaresearch.com/wp-content/uploads/2026/07/Turkiye_Banking_Sector_Outlook_July2026.pdf)** — Retained original Turkish stage-1 NPL snapshot; not rechecked in this audit.
- **[61] [Revolut Help: countries where Revolut offers credit products](https://help.revolut.com/help/more/question-credit-eligible-countries/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[62] [Santander Consumer Bank AS: company presentation Q1 2026 (Norway, Sweden, Denmark, Finland)](https://www.santanderconsumer.no/siteassets/h-49b6ad/om-oss/investor-relations/company-presentation/scb-as-company-presentation-q1-2026-final.pdf)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[63] [Santander: Santander Consumer Finance begins operations in Greece (May 2021)](https://www.santander.com/en/press-room/press-releases/2021/05/santander-consumer-finance-begins-operations-in-greece)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[64] [OeNB: loans to households by purpose (consumer loans €18,824M, Sep 2026)](https://www.oenb.at/isawebstat/stabfrage/createReport?lang=EN&report=1.5.13)** — Rechecked in the raw OeNB table (last updated 30.10.2026): €18.824bn consumer loans in September 2026, €18.239bn in July, €17.821bn in December 2025 and €17.478bn in December 2024. The model now uses September, the latest observation; growth since December 2025 is 5.63%.
- **[65] [OeNB: Financial Stability Report 51 (2026), consolidated NPL ratio 3.0% in 2025](https://www.oenb.at/daten-und-forschung/publikationen/publikationsreihen/oenb-report/financial-stability-report/2026/financial-stability-report-51.html)** — Rechecked in OeNB Financial Stability Report 51: 3.0% consolidated all-loan NPL in 2025. Replaced the unavailable press-release URL.
- **[66] [Santander Consumer Bank Austria: 2025 results (1 Apr 2026)](https://www.santanderconsumer.at/storage/3571/pa_20260401_jahresergebnis2025.pdf)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[67] [KSV1870: private bankruptcies, first half of 2026](https://www.ksv.at/KSV1870_Privatkonkurse_1HJ_2026)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[68] [RecordingLaw: Austrian collection fee caps (Inkasso-VO, BGBl. 141/1996), Jul 2026](https://www.recordinglaw.com/austria/debt-law/debt-collection/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[69] [Austrian Federal Ministry (BMWKMS): unsolicited messages (advertising calls need consent)](https://www.bmwkms.gv.at/en/topics/telecom-and-postal-services/telecommunications-law-and-policy/Unsolicited-messages.html)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[70] [PAIR Finance: starts in Austria (15 Sep 2021)](https://pairfinance.com/en/newsroom/pressreleases/pair-finance-starts-in-austria)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[71] [Famulor: AI voice agent for debt collection, compliance playbook (9 Oct 2026)](https://www.famulor.io/de/blog/ai-voice-agent-for-debt-collection-compliance-playbook)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[72] [Pound Sterling Live: EUR/USD daily history 2026 (29 Oct mid 1.1145)](https://www.poundsterlinglive.com/history/EUR-USD-2026)** — Rechecked: USD 1.1145 per EUR, 29 October 2026 daily midpoint. This is not the closing rate.
- **[73] [Banca d'Italia: euro reference rates, 16 Sep 2026 (DKK 7.4755)](https://www.bancaditalia.it/compiti/operazioni-cambi/cambio/cambi_rif_20260916)** — Rechecked: DKK 7.4755 per EUR, 16 September 2026. DKK books convert through EUR; the FX observations are from different dates.
- **[74] [Financer.dk, citing Danmarks Nationalbank (DNPUDDK1): consumer lending DKK 122.2bn, May 2026](https://financer.dk/laan/statistik-forbrugslan-danmark/)** — Rechecked: DKK 122.2bn consumer lending, May 2026, as reproduced from Danmarks Nationalbank. A secondary source.
- **[75] [Central Bank of Ireland: overview of the non-mortgage consumer credit market (Mar 2024)](https://centralbank.ie/docs/default-source/publications/financial-stability-notes/overview-of-non-mortgage-consumer-credit-market-in-ireland.pdf)** — Original PDF was not readable. The inherited 2.0% consumer signal is an old rounded proxy from 2023, not a verified current rate.
- **[76] [Trading Economics, citing the Central Bank of Ireland: consumer credit, Aug 2026](https://tradingeconomics.com/ireland/consumer-credit)** — Rechecked actual-observation page: €14.767bn consumer credit in August 2026. Forecast values are excluded.
- **[77] [Trading Economics, citing the Bank of Greece: consumer credit, Sep 2026](https://tradingeconomics.com/greece/consumer-credit)** — Rechecked: €8.9026bn consumer credit, September 2026, the latest actual observation (August was €8.7782bn). Forecast values are excluded.
- **[78] [Greek City Times, citing the Bank of Greece FSR: household NPL ratio 8.6% (25 Oct 2026)](https://greekcitytimes.com/2026/10/25/greek-banks-profits-bad-loans-2026)** — Not readable in this audit. The inherited 8.6% household NPL includes mortgages and is explicitly treated as a proxy.
- **[79] [Bank of Finland via STT Info: households' consumer credit €28.0bn (1 Jul 2025)](https://www.sttinfo.fi/tiedote/71299645/kotitalouksilla-runsaasti-kulutusluottoja-kasvuvauhti-hidastunut?lang=fi)** — Not readable in this audit. The inherited €28.0bn consumer book and March 2025 observation date are retained and flagged as old.
- **[80] [Trending Topics: KSV1870 collections and PSD2 account check (Sep 2023)](https://www.trendingtopics.eu/ksv1870-inkasso-neu-mit-esg-faktor/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[81] [BBVA Perú: Moody's Local rating report, Jun 2026](https://www.bbva.pe/content/dam/public-web/peru/documents/personas/inversiones/Moodys-Local-Jun-26.pdf)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[82] [BBVA: 2Q26 report, business areas, Turkey (Garanti BBVA)](https://shareholdersandinvestors.bbva.com/informes/2q26-report-business-areas-turkey/)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
- **[83] [Danmarks Nationalbank: Danes' housing debt is increasing (26 Jun 2026; DKK 2,076bn, May 2026)](https://www.nationalbanken.dk/en/news-and-knowledge/data-and-statistics/banking-and-mortgage-lending/lending/20260626-danes-housing-debt-is-increasing-in-both-banks-and-mortgage-credit-institutions)** — Historical citation; its external numerical claims were not rechecked in this arithmetic audit.
