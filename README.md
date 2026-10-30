# Murphy's Next Market

A one-page, consulting-style market-entry case study that answers one question: **which market should Murphy AI enter next, and how?**

It was written as a work sample for a Founder's Associate application at Murphy (getmurphy.ai), and is aimed at Murphy's founders. The answer comes first (Poland: build; Colombia: light; Saudi Arabia: wait; India: don't enter). After that come ten numbered exhibits, a transparent financial model you can adjust, a scorecard whose weights you can change, and a verification log with 54 numbered sources.

> **Disclaimer.** This is an independent case study. It is not affiliated with or endorsed by Murphy. Every figure is either cited to a numbered source or labelled as an assumption or the author's judgement. Market data was checked against sources on 30 October 2026.

## Run it

The site is plain HTML, CSS and vanilla JavaScript ES modules, with no framework and no build step. ES modules don't load over `file://`, so serve the folder:

- **VS Code:** install the **Live Server** extension, right-click `index.html`, then **Open with Live Server**.
- **Or from a terminal:** `python3 -m http.server` in this folder, then open http://localhost:8000.

## Test it

```sh
node --test
```

This runs `tests/model.test.js` (Node 18+). It checks the model against the base case in section 7.4 of `BUILD_SPEC.md`: every fee pool, revenue, contribution, cumulative and break-even value (to ±0.05), the scorecard (3.80 / 3.25 / 2.60 / 2.15), the fit averages, the sensitivity cases (2% fee, 2.5% and 3% share, competition-only weights) and the display rules (true minus sign, no `−0.0`).

## Change the assumptions

All inputs live in **`js/data.js`**: country books, FX rates, delinquency signals, price indices, entry costs, cure rate, gross margin, slider defaults, fit ratings, risks, scorecard scores and weights, plan phases, the verification log and the sources. Edit a value and reload the page. The KPIs at the top, the charts, the tables and the footnote figures all recompute from `js/model.js`.

`js/data.js` is a copy of `reference/data.js`, and each value was checked against its source. If you change a fact, re-check the source and update `VLOG` so the verification log stays accurate.

## Project layout

```
index.html            semantic markup, static copy, empty chart/table containers
css/styles.css        design tokens, layout, components (light-only on purpose)
js/data.js            all inputs, citations, sources and the verification log
js/model.js           pure functions: fee pool, revenue, contribution, break-even, scores, number formatting
js/charts.js          comparison-row bar renderer, Harvey-ball SVG, tooltip
js/main.js            wires sliders → model → DOM; tables; plan tabs; citation links; header-nav highlighting
tests/model.test.js   node:test unit tests for model.js
reference/            the finished, fact-checked reference page and data
BUILD_SPEC.md         the build specification
```

## Deploy

### Vercel (primary)

The project is set up for Vercel with no build step:

- `vercel.json` turns off framework detection and the install and build steps, serves the folder root as-is, enables clean URLs and adds basic security headers.
- `.vercelignore` limits the upload to the site itself (`index.html`, `css/`, `js/`). The spec, reference page, tests and README stay private.

To deploy, use either route:

- **From Git:** push the folder to a GitHub repo, then on vercel.com go to Add New → Project and import it. Leave Framework Preset as **Other**, with no build command and the root directory as `./`. Every push to `main` redeploys.
- **From the CLI:** `npm i -g vercel`, then run `vercel` in this folder for a preview and `vercel --prod` for production.

After the first deploy, open `https://<your-domain>/BUILD_SPEC.md` to confirm it returns 404, which means the ignore list worked. Once you know the final URL, you can add `og:url` and an `og:image` to `index.html` for richer link previews.

### Other static hosts

- **GitHub Pages:** push to a repo, then go to Settings → Pages → Deploy from a branch → `main` / root. This publishes every file in the repo.
- **Netlify:** drag the folder onto https://app.netlify.com/drop.
