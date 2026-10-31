# Murphy's Next Market

A one-page, consulting-style market-entry case study that answers one question: **which market should Murphy AI enter next, and how?**

It was written as a work sample for a Founder's Associate application at Murphy (getmurphy.ai), and is aimed at Murphy's founders. It screens 24 countries down to a shortlist of four, then compares those four in depth. The answer comes first (Poland: build; Colombia: light; Austria: add-on from Germany; Saudi Arabia: wait). After that come ten numbered exhibits, a transparent financial model you can adjust, a scorecard whose weights you can change, and a verification log with 83 numbered sources. The overview page gives the distilled answer. Each step of the framework has its own page, and each candidate country has its own case page.

> **Disclaimer.** This is an independent case study. It is not affiliated with or endorsed by Murphy. Every figure is either cited to a numbered source or labelled as an assumption or the author's judgement. Market data was checked against sources on 30–31 October 2026.

## Run it

The site is plain HTML, CSS and vanilla JavaScript ES modules, with no framework and no build step. ES modules don't load over `file://`, so serve the folder:

- **VS Code:** install the **Live Server** extension, right-click `index.html`, then **Open with Live Server**.
- **Or from a terminal:** `python3 -m http.server` in this folder, then open http://localhost:8000.

## Test it

```sh
node --test
```

This runs `tests/model.test.js` and `tests/screen.test.js` (Node 18+). It checks the model against the base case in section 7.4 of `BUILD_SPEC.md`: every fee pool, revenue, contribution, cumulative and break-even value (to ±0.05), the scorecard (3.80 / 3.30 / 3.25 / 2.60), the fit averages, the sensitivity cases (2% fee, 2.5% and 3% share, competition-only and fit-only weights), the screen data (24 countries, top nine, shortlist pools match the model) and the display rules (true minus sign, no `−0.0`).

## Change the assumptions

All inputs live in **`js/data.js`**, including the 24-country screen (`SCREEN1`, `SCREEN2`, and `SCREEN_DETAIL`/`SENSITIVITY` for the full screen page): country books, FX rates, delinquency signals, price indices, entry costs, cure rate, gross margin, slider defaults, fit ratings, risks, scorecard scores and weights, plan phases, the verification log and the sources. Edit a value and reload. The headline numbers, charts, tables, footnotes and country pages all recompute from `js/model.js`. Shared wording such as verdicts, market rows and competition cards is in `js/content.js`. The two screen tables on `framework/screen.html` are static HTML copied from the reference; if you change `SCREEN1`/`SCREEN2`, update those tables too.

`js/data.js` is a copy of `reference/data.js`, and each value was checked against its source. If you change a fact, re-check the source and update `VLOG` so the verification log stays accurate.

## Pages

| Page | What's on it |
|---|---|
| `index.html` | Overview: the answer, headline numbers, the four verdicts and one insight card per framework step |
| `framework/approach.html` | SCQA framing and the market-entry framework (Exhibit 1) |
| `framework/screen.html` | Summary of the 24-country screen: the funnel and the stage-2 table (Exhibits 2–3) |
| `framework/screening.html` | The full country screen (Exhibits S1–S9): long list, knock-outs, sortable stage-1 table, a country-by-country calculation, stage 2 with a slope chart, a live stress test and the screen's own method notes, log and sources |
| `framework/market.html` | Consumer credit and delinquency (Exhibit 4), fee pools (Exhibit 5) |
| `framework/competition.html` | Competitive landscape (Exhibit 6) |
| `framework/fit.html` | Right to win, Harvey balls (Exhibit 7) |
| `framework/financials.html` | Interactive 3-year model (Exhibit 8) |
| `framework/risks.html` | Risk register (Exhibit 9) |
| `framework/scorecard.html` | Weighted scorecard with adjustable weights (Exhibit 10) |
| `framework/plan.html` | 12-month Poland plan, other markets, triggers (Exhibits 11–12) |
| `framework/sources.html` | Method, verification log and the 83 sources |
| `countries/index.html` | Hub of the four country cases |
| `countries/{poland,colombia,austria,saudi-arabia}.html` | One market's slice of every framework step, plus where it ranked in the screen |

## Project layout

```
index.html, framework/*.html, countries/*.html
                      page shells: static copy and empty containers; <body data-page> picks what main.js renders
css/styles.css        design tokens, layout, components (light-only on purpose)
js/data.js            all inputs, citations, sources and the verification log (copy of reference/data.js)
js/content.js         copy shared by framework and country pages: verdicts, market rows, competition, next steps, triggers
js/model.js           pure functions: fee pool, revenue, contribution, break-even, scores, number formatting
js/charts.js          comparison-row bar renderer, Harvey-ball SVG, tooltip
js/site.js            header, footer, pager, citation links, fixed model values
js/sections.js        exhibit renderers (tables, charts, live model, scorecard, plan tabs, method)
js/country.js         country hub and country case pages
js/screen.js          pure functions for the screen: knock-outs, stage-1 and stage-2 scores, break points
js/screening-main.js  wires the screen into framework/screening.html (loaded only on that page)
js/main.js            entry point for every page
tests/model.test.js   node:test unit tests for model.js
tests/screen.test.js  node:test unit tests for screen.js (SCREENING_PAGE_SPEC.md, section 3.3)
reference/            the finished, fact-checked single-page reference
BUILD_SPEC.md         the build specification
SCREENING_PAGE_SPEC.md  the specification for the full country screen page
```

Citations are written as plain `[n]` in the copy. They are turned into links to `framework/sources.html#sn` when the page loads.

## Deploy

### Vercel (primary)

The project is set up for Vercel with no build step:

- `vercel.json` turns off framework detection and the install and build steps, serves the folder root as-is, enables clean URLs and adds basic security headers.
- `.vercelignore` limits the upload to the site itself (`index.html`, `framework/`, `countries/`, `css/`, `js/`). The spec, reference page, tests and README stay private.

To deploy, use either route:

- **From Git:** push the folder to a GitHub repo, then on vercel.com go to Add New → Project and import it. Leave Framework Preset as **Other**, with no build command and the root directory as `./`. Every push to `main` redeploys.
- **From the CLI:** `npm i -g vercel`, then run `vercel` in this folder for a preview and `vercel --prod` for production.

After the first deploy, open `https://<your-domain>/BUILD_SPEC.md` to confirm it returns 404, which means the ignore list worked. Once you know the final URL, you can add `og:url` and an `og:image` to `index.html` for richer link previews.

### Other static hosts

- **GitHub Pages:** push to a repo, then go to Settings → Pages → Deploy from a branch → `main` / root. This publishes every file in the repo.
- **Netlify:** drag the folder onto https://app.netlify.com/drop.
