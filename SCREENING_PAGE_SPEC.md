# Country screening: current contract

This specification describes the implemented screen; the original one-page brief is retained in `archive/BUILD_SPEC.md` for historical context.

## Inputs and provenance

`js/data.js` is authoritative. `SCREEN_DETAIL` contains exactly 24 unique country codes. Stage 1 uses `hhDebtPctGDP`, `gdpUSDm`, `gdpPerCapitaUSD`, `bankNPL`, its observation date and source, and four ability components (language, rules, client, neighbour), each with a score and explanation. Missing household-debt data fails K1; missing bank-NPL data fails K2. Ability is scored out of eight.

Nine records also contain `stage2`: `bookLocalBn`, `bookCurrency`, `signal` (a fraction), and derived `bookUSDbn`/`price` getters, signal/book descriptions and source citations, proxy status and stale-observation flags. Display flags describe the captured research snapshot, rather than being an automatic freshness claim. The four financial-model countries derive their book, signal and price directly from these records. Price is calculated at full square-root precision in both stages, with no intermediate rounding. Local-currency books convert using the explicitly stated FX quotation convention. `ENTRY_COSTS` holds separate author assumptions.

There are no stored country rankings, attractiveness outputs, fee pools or break-point results. Historical data in `archive/` is never imported by the live site.

## Calculations

The household-debt amount is an explicitly labelled proxy: older debt/GDP ratios times a 2026 GDP estimate. Observation years are displayed; Egypt uses an IIF Q3 2019 ratio and Czechia IMF 2022. Base knock-outs are applied in order: household debt under $40bn or missing; bank NPL under 1% or missing; no language, client or neighbouring-market points. Stage 1 attractiveness is household debt × bank-NPL fraction × price index, log-scaled over survivors. Price index is the square root of GDP per capita relative to Poland, capped at 1.5. Score is 50% attractiveness plus 50% ability/8.

The top nine are re-tested in stage 2 where research exists. A top-nine country without stage-2 data is reported as excluded, never silently promoted or assigned made-up data. Fee pools use the same financial-model function: book × signal × flow multiplier × cure rate × fee × price. The stage-2 score uses log-scaled fee pools and ability/8. The first four are shortlisted. Equal scores preserve source ordering; no random tie-breaking is used.

Signal break points vary one country's stage-2 delinquency signal, hold all other settings at base, and bisect the 0–100% signal interval. `thresholdToEnter` returns a fraction or null if entry cannot be reached in that interval. Threshold labels are approximate and rounded to two percentage decimal places; membership around the calculated value is regression-tested.

## Pages and interactions

`framework/screen.html` and `framework/screening.html` use shared generated stage-2 rows. Country cases use the same calculated base ranks. Base results are pre-rendered into the production HTML, including citations. The detailed page adds sortable stage-1 inputs, native chart disclosures, country calculation regions and a live stress test.

Stress settings are attractiveness 20–80% (step 10), minimum debt $20–80bn (step 10), minimum bank NPL 0.5–2% (step 0.1), and AT/IE/DK/FI signal overrides 0.5–6% (step 0.1). The first three controls define 784 combinations. The interface uses neutral stress-test wording. With audited inputs, 80% attractiveness and a 0.5% NPL floor give PL, CO, SA, AT; the old input set instead removed Colombia. Assertions and screenshots must use the current input set.

URL parameters use the `screen.` namespace, validate against slider bounds, and snap to supported steps. Reset restores defaults and removes only this screen's parameters. Sorting preserves keyboard focus. Opening a country calculation moves focus to the region; closing it or pressing Escape returns focus to its opener when available. Citation links do not open the drill-down.

## Verification

`npm test` covers base results, the slider matrix, calculated thresholds, missing data and model precision. `npm run test:static` checks the generated tables, citation targets and complete page content after building. `npm run test:browser` verifies live controls, no-JavaScript rendering, mobile widths, keyboard access and printing.
