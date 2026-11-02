# Murphy's Next Market

An independent market-entry case study for a Murphy Founder's Associate application. It screens 24 countries, compares four in depth, and presents a financial model, adjustable scorecard, entry plan and 83 numbered sources. The base recommendation is Poland first, then a small entry into Colombia, Austria as an add-on, and Saudi Arabia on hold.

This is not affiliated with or endorsed by Murphy. Research was checked on 30–31 October 2026. Sourced facts, assumptions and author judgements are distinguished in the case. The historical verification log records that research snapshot; code changes do not imply the external sources have been reverified.

## Run locally

Use Node.js 22.13+ or 24+ (CI uses Node 24). The independent numerical audit also requires Python 3.11+ (CI uses Python 3.12).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8000. `dev` first builds the complete site into `dist/`, then serves it. After editing source files, stop the server and rerun `npm run dev`. To serve an existing build, use `npm run preview`. Set `PORT` to use another port.

The runtime is vanilla HTML, CSS and JavaScript. Development dependencies generate complete base-case HTML and run tests; no framework or server is needed in production. Serve `dist/`, rather than the repository root. Navigation, citations, country cases and base-case exhibits remain readable with JavaScript disabled. Interactive controls require JavaScript.

## Check changes

```sh
npm run audit
npm test
npm run build
npm run test:static
npx playwright install chromium
npm run test:browser
```

Once Chromium is installed, `npm run check` runs the independent audit, unit tests, build, static checks and browser tests in order. Browser tests start and stop their own server on port 4173 and never reuse another preview server. This keeps tests pointed at `dist/` even when a separate server serves source templates on port 8000.

Unit tests cover published base-case results, shared model/screen precision, calculated break points, all 784 primary screen-slider combinations, URL validation and CSV reconciliation. Static checks cover all 18 pages, navigation, citation anchors, IDs and excluded publication files. Browser checks cover every page at 360, 400, 768, 1280 and 1600px, content without JavaScript, scenarios, exports, reset buttons, sorting, drill-downs, keyboard interactions and print visibility. Optional font requests are blocked during browser tests to exercise the fallback font.

GitHub Actions runs the same checks on pushes and pull requests. Failed browser runs upload traces in `test-results/`.

## Authoritative source files

| Location | Responsibility |
| --- | --- |
| `index.html`, `framework/*.html`, `countries/*.html` | Page templates and narrative copy |
| `js/data.js` | Sourced inputs, FX snapshot, source metadata, entry-cost assumptions, ratings, plan and historical verification log |
| `js/model.js` | Financial calculations, scorecard and formatting |
| `js/screen.js` | Knock-outs, rankings and calculated signal thresholds |
| `js/screen-sections.js` | Shared summary/full screening exhibits |
| `js/content.js` | Shared verdicts, market commentary, competitors and triggers |
| `js/sections.js`, `js/country.js`, `js/screening-main.js` | Page rendering and interactive exhibits |
| `js/site.js`, `js/charts.js`, `js/main.js` | Navigation, citations, accessible charts and initialization |
| `js/scenario.js`, `js/export.js` | Validated URL scenarios and financial CSV export |
| `css/styles.css` | Design tokens, responsive layouts and print styles |
| `scripts/` | Static generation, preview and publication checks |
| `tests/` | Unit and browser regression tests |
| `SCREENING_PAGE_SPEC.md` | Current screening data and behavior contract |
| `archive/` | Historical build specification, reference page and starter; excluded from publication |
| `dist/` | Generated production site; ignored by Git |

The build renders the same page modules used in the browser. Each page renders in an isolated DOM, then its HTML is saved to `dist/`; the browser wires up live interactions after loading. Generated files should never be edited.

## Change inputs

Edit `SCREEN_DETAIL` in `js/data.js`. Each record contains stage-1 household debt/GDP/NPL and ability inputs; the nine researched stage-2 markets also carry a local-currency consumer book, currency code, signal and citation metadata. USD books and price indices are derived at full precision. Shortlist-country financial inputs (`C`) derive from those exact stage-2 records; their USD books use the sourced local amounts and `FX` conversion expressions. Entry-team costs, cure rate, margin, scenario defaults, fit ratings and scorecard judgements are also in that file.

Rankings, fee pools and sensitivity thresholds are calculated, never manually maintained. Both screen tables and country rank summaries use the same results. Preserve calculation precision in inputs; round only for display. Recheck sources when changing factual inputs, and record new research separately from the historical verification snapshot. Re-run `npm run audit` and rebuild after any change.

## Share or export a scenario

Financial, scorecard and screen controls write validated, page-specific parameters into the current URL. Copying the browser URL restores the settings when opened or reloaded. **Reset** removes that page's scenario parameters while retaining unrelated parameters and anchors.

For example: `/framework/financials.html?fin.fee=2&fin.share=2.5`. Financial parameters are percentages except `K`, the flow multiplier. Screen controls use `screen.wA`, `screen.minDebt`, `screen.minNPL`, and country override keys (`AT`, `IE`, `DK`, `FI`). Screen signal parameters are percentages; the internal model uses fractions. Scorecard parameters use `score.market`, `score.competition`, `score.fit`, `score.finance`, and `score.risk`.

**Download model CSV** exports all countries and years with the selected assumptions, revenue, costs, contribution and break-even shares. Use the browser's Print / Save as PDF to share the current page; controls and navigation are omitted and every plan phase is included.

## Deploy

Vercel uses `npm ci`, runs `npm run build`, and publishes only `dist/`, as configured in `vercel.json`. Import this repository with Framework Preset **Other**; the build, install and output settings come from `vercel.json`. `.vercelignore` excludes historical material, documentation and tests from the upload, while preserving the build scripts and package lockfile. `cleanUrls` serves pages without `.html` (for example `/framework/market`); internal links still end in `.html` and are redirected once.

**Analytics.** `js/main.js` loads Vercel Web Analytics (`/_vercel/insights/script.js`) on every page, which records one page view per page load. It is skipped on `localhost` and `127.0.0.1`, so local runs and tests are not counted. Turn it on in the Vercel dashboard: open the project, go to **Analytics**, and click **Enable**; the script path only exists after that and the next deployment.

For Netlify or other static hosting, run `npm ci && npm run build` and publish `dist/`. GitHub Pages must publish that generated directory through an Actions workflow or artifact; publishing the repository root would expose source and historical files and omit pre-rendering.

## Numerical audit (31 October 2026)

The current audit is documented in [audit/NUMERICAL_AUDIT.md](audit/NUMERICAL_AUDIT.md). `npm run audit` independently recalculates the financial model with Python Decimal at 45-digit precision and compares 30,000+ results across every one of the 1,881 financial slider combinations. It also independently checks the full base screen, fit averages, scorecard and six entry thresholds. Audited raw inputs and results are retained in `audit/inputs.json` and `audit/recalculated.json`.

Core corrections include full-precision price indices, explicit local-currency conversion for all nine stage-2 books, Ireland’s 2023 household ratio, the retrieved 2026 GDP estimates, Austria’s verified July book, and matched March book/delinquency data for Colombia. Source-review notes distinguish observed values from inaccessible or retained snapshots; the arithmetic audit does not certify all 83 external sources. In particular, the inherited COP conversion, several NPL signals and older inputs still need direct source confirmation.

Country P&L tables use an integer ledger in $000 (displayed as $M to three decimals). Revenue rounds first; gross profit rounds after applying the assumed margin; contribution subtracts displayed costs; totals sum displayed years. This makes displayed rows and columns reconcile. Headlines, charts, break-even calculations and CSV use full precision, so small rounding differences from the ledger are explicitly disclosed. Year-3 run-rate break-even and cumulative three-year break-even are separate outputs. Share assumptions are annual averages, and positive contribution is not described as cash-flow payback.
