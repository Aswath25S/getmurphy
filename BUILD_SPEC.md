# Build Spec: "Murphy's Next Market", a market-entry case study website

> **How to use this document**
> 1. Create an empty folder, open it in VS Code, and put this file in it as `BUILD_SPEC.md`.
> 2. Also put the `reference/` folder in it: `reference/index.html` is the finished, fact-checked page, and `reference/data.js` holds every verified input, citation and source. The AI copies from both.
> 3. Open Claude (Claude Code, or Claude in VS Code) or ChatGPT (Codex / Copilot Chat) and paste the **Kickoff prompt** below.
> 4. Then run the **Build phases** (section 3) one at a time. After each phase, open the site and check it against that phase's checklist before moving on.
> 5. Optional, after the main site works: add the separate country-screen page with `SCREENING_PAGE_SPEC.md`.

---

## 0. Kickoff prompt (paste this first)

```
You are a senior front-end engineer and an ex-strategy-consultant. Read BUILD_SPEC.md in this
workspace fully before writing any code. If reference/index.html exists, treat it as the visual
and copy reference: match its text exactly and its look closely, but restructure the code into
the multi-file layout in section 2 of the spec. reference/data.js holds the fact-checked data:
copy its values into js/data.js unchanged. Every fact on the page carries a [n] citation; never
add a number without a citation or an explicit "assumption" label.

Build a static website (plain HTML, CSS and vanilla JavaScript ES modules, no framework, no build
step) following the spec. Work in the phases listed in section 3. After each phase, stop, list
the files you changed and what I should check, and wait for me to say "next".

Rules:
- Every number shown on the page comes from js/data.js or is computed in js/model.js. Never
  hard-code a computed number in HTML.
- Don't invent facts, sources or figures. If something is missing from the spec, ask me.
- Keep it accessible (semantic HTML, keyboard focus states, prefers-reduced-motion) and
  responsive down to 360px wide with no horizontal page scroll.
Start with Phase 1.
```

---

## 1. What we're building

**Purpose.** A one-page, scrolling case study, written like a McKinsey/BCG/Bain engagement write-up. It answers one question: *"Which market should Murphy AI enter next, and how?"* It screens 24 countries down to four, then compares those four in depth. It's a job-application demo for a Founder's Associate role at Murphy (getmurphy.ai), a Barcelona startup whose AI voice agents collect overdue consumer debt for banks (clients include Santander, Revolut and BBVA). The page has to read like a real consulting deliverable: an answer-first summary, action titles, numbered exhibits with source lines, and a transparent model.

**Audience.** Murphy's founders. They're busy and numerate, and they'll poke at the assumptions.

**The answer (the page's thesis).**

| Market | Verdict | One-line reason |
|---|---|---|
| Poland | **Enter: build** | Largest fee pool (~$146M/yr in the base case, about 1.5× Colombia's), EU's highest bank NPL ratio, EU rulebook already handled, warm path via Santander Consumer Bank Polska and Revolut |
| Colombia | **Enter: light** | Best product fit (Spanish, LatAm markets, BBVA) and nearly the same break-even share as Poland; Revolut plans unsecured loans there in 2027; run from Mexico |
| Austria | **Enter: add-on** | Small (~$45M/yr) but almost free to add: German live, EU rules, Germany and Italy next door, Santander Consumer Bank Austria; served from the German team |
| Saudi Arabia | **Wait** | Big book but 0.9% NPL, flat lending, SAMA call caps, Saudization politics |

India was in the first draft but drops out in the screen (rank 9 of 9 in stage 2; ability to win 1 of 8). Ireland is the named runner-up.

**Must-have features.**
1. Sticky header nav (Murphy-style) that highlights the current section, with a dark-green "Explore the model" button; on smaller screens the links become a horizontally scrolling second row.
2. Twelve numbered exhibits, each with a title and a source/footnote line. Exhibits 2–3 are the country screen.
3. **Interactive financial model** (Exhibit 8): three sliders recompute the fee pools, the 3-year P&L table, the cumulative-contribution bar chart, the break-even share, and the headline KPIs at the top of the page.
4. **Interactive scorecard** (Exhibit 10): five weight sliders recompute weighted scores and re-rank the countries.
5. Harvey-ball matrix (Exhibit 7) drawn as inline SVG, and a tabbed 12-month plan (Exhibit 11) in Murphy's feature-list style.
6. A visual language borrowed from getmurphy.ai (see section 4), light-only on purpose, and clearly labelled as an independent case study.
7. Numbered source list with live links; inline citations like `[3]`.

**Out of scope.** No backend, no analytics, no cookies, no external chart library.

---

## 2. Tech stack and file structure

- Plain HTML5, CSS3 (custom properties) and vanilla JS ES modules. Open it with the VS Code **Live Server** extension (ES modules don't load over `file://`).
- Google Fonts: **Hanken Grotesk** (400/500/600/700) for everything. Always declare a fallback stack.
- Deploy target: GitHub Pages, Netlify or Vercel (static).

```
/
├─ index.html            # semantic markup, static copy, empty chart/table containers
├─ css/
│  └─ styles.css         # tokens, layout, components
├─ js/
│  ├─ data.js            # copied from reference/data.js — ALL inputs, citations, sources, log
│  ├─ model.js           # pure functions: pool, revenue, contribution, break-even, scores
│  ├─ charts.js          # bar-row renderer, Harvey-ball SVG, tooltip
│  └─ main.js            # wires sliders → model → DOM; header nav highlighting; plan tabs
├─ tests/
│  └─ model.test.js      # node:test unit tests for model.js (run: node --test)
├─ reference/
│  ├─ index.html         # the finished, fact-checked page
│  └─ data.js            # verified inputs, citations, sources, verification log
└─ README.md             # how to run, deploy, and change assumptions
```

---

## 3. Build phases (run one at a time)

**Phase 1: Skeleton and design system.** Create the files, design tokens, font, sticky header, panels, green band, stage/product-card style, footer and all section shells with headings. *Check:* it looks like a sibling of getmurphy.ai without using Murphy's logo; at 360px the nav becomes a scrolling row and nothing scrolls sideways.

**Phase 2: Data and model.** Copy `reference/data.js` to `js/data.js` unchanged, write `model.js` as specified in section 7, plus `tests/model.test.js`. *Check:* `node --test` passes, and the base case matches the table in 7.4.

**Phase 3: Static content.** Write the summary, approach, screen (Exhibits 2–3, copied as static tables from the reference), market, competition, risks, entry plan and method sections with the copy from section 5, and render the tables from data. *Check:* every citation `[n]` matches the source list.

**Phase 4: Charts and interactivity.** Add the fee-pool chart, financial model sliders, cumulative chart, P&L table, Harvey balls, scorecard sliders, ranking chart, plan tabs, tooltips and header-nav highlighting. *Check:* moving sliders updates everything, including the headline KPIs at the top; Reset restores the base case.

**Phase 5: Polish and QA.** Run through the acceptance checklist (section 9). Write the README. Deploy.

---

## 4. Design system (inspired by Murphy's own website)

**Concept.** The page should feel like it belongs next to getmurphy.ai, so a Murphy founder recognises the visual language, while staying clearly an *independent* case study.

What to borrow from Murphy's site:
- a white page, with content grouped in large warm off-white rounded panels;
- one tight, modern grotesk sans for everything, with big medium-weight headlines and negative letter-spacing;
- big dark-green numbers with small grey captions underneath;
- a full-width forest-green band with white text in a 2×2 grid, separated by hairlines;
- a white "product card" floating on a blurred tan/gold backdrop;
- small green uppercase labels with letter-spacing;
- a light-green "✓ Active" style pill;
- a feature list where the active item is black and the rest are faded grey;
- comparison rows (label left, big value right, thin bar underneath);
- a dark-green button in the header.

**Do NOT copy:** Murphy's logo, wordmark or name as branding, or any of its images. Use the "Next Market" wordmark below and keep the "Independent case study" label visible. The page must never look like it *is* Murphy's site.

The design is **light-only on purpose**, like the source site. Set every colour explicitly and give `body` a background so it renders the same on a dark host.

### 4.1 Tokens (`css/styles.css`)

```css
:root{
  --page:#FFFFFF; --panel:#F4F4F0; --card:#FFFFFF;
  --ink:#161616; --ink-2:#55554F; --muted:#86857D; --faint:#BAB7AD; --rule:#E4E3DD;
  --green:#2A4B3A;      /* brand dark: button, band, footer */
  --green-num:#2C5240;  /* big numbers, labels, links */
  --green-bar:#2F6A4B;  /* highlighted data (Poland) */
  --green-soft:#E6EEE8; /* pills, highlighted table rows */
  --on-green:#FFFFFF; --on-green-2:#C3D0C7; --on-green-rule:rgba(255,255,255,.16);
  --bar-ctx:#B8B5AB;    /* other countries' bars */
  --track:#EEEDE8;      /* bar track */
  --amber:#7A5600; --amber-soft:#F5EDDA; --red:#94391F; --red-soft:#F6E4DD;
  --tan-1:#A8906A; --tan-2:#E3D5B6; --tan-3:#C3AA7D; --tan-4:#D8C49D;
  --f:"Hanken Grotesk", "Helvetica Neue", Arial, system-ui, sans-serif;
  color-scheme: light;
}
body{ background:var(--page); color:var(--ink); font-family:var(--f); font-size:17px; line-height:1.6; }
```

Never use a literal colour in a component rule; always use tokens. (The one exception is the Harvey-ball SVG fills, which can use the same hex values.)

### 4.2 Type
- One family: **Hanken Grotesk** (Google Fonts, weights 400/500/600/700).
- H1: 500, `clamp(42px,6.4vw,80px)`, line-height 1.02, letter-spacing −0.035em, `text-wrap:balance`.
- H2 (action titles): 500, `clamp(32px,4.4vw,56px)`, line-height 1.06, letter-spacing −0.035em.
- H3: 500, `clamp(22px,2.2vw,28px)`, letter-spacing −0.025em.
- Lede: `clamp(18px,1.6vw,22px)`, `--ink-2`, max ~60ch. Body: 17px.
- `.label` (eyebrows, exhibit numbers, card headers): 13px, 500, uppercase, letter-spacing .12em, `--green-num`.
- KPI numbers: `clamp(40px,5vw,68px)`, 500, letter-spacing −0.04em, `--green-num` (the 3rd and 4th KPI in `--ink`, like Murphy's "100%" and "<0.9 s").
- All numbers: `font-variant-numeric: tabular-nums`.

### 4.3 Layout
- Container `.in`: max-width 1200px, centred. Side gutter on each full-width band: `padding-left/right: max(16px, env(safe-area-inset-left/right,0px))`.
- **Header (replaces the side rail):** sticky, white at 94% opacity with backdrop blur, 1px bottom rule, 72px tall. Left: wordmark "Next Market" with a 3-bar mini chart icon (two grey bars, one green). Middle: section links (Summary, Market, Competition, Fit, Financials, Risks, Scorecard, Plan, Sources); the active one gets a `--panel` pill background. Right: dark-green button **"Explore the model"** → `#financials`. Below 1240px, the links move to a second, horizontally scrolling row under the header, and the "Independent case study" pill shows next to the wordmark.
- Section rhythm: `padding-top: clamp(56px,8vw,112px)`; `scroll-margin-top` ≈ 84px (110px when the second nav row shows).
- **Panels:** `--panel` background, 20px radius, `clamp(24px,4.5vw,56px)` padding. Use them for Summary, Market, Company fit, Scorecard and Method. Leave Approach, Competition, Financials, Risks and Plan on white, so the page alternates like Murphy's.
- **Green band:** the Verdicts section is a full-bleed `--green` band (edge to edge), with content inside `.in`.
- Wide tables sit in `.tscroll{overflow-x:auto; position:relative}`. `position:relative` is required, or visually hidden screen-reader spans leak out and cause page overflow.

### 4.4 Components
- **Hero (inside a panel):** label, H1 ("Where should Murphy go next?<br>Poland first, Colombia light."), lede, meta line, then a **KPI row** with no boxes, a 4-column grid (2 on phone) with a bottom hairline, like Murphy's "+4 pts / −60% / 100% / <0.9 s" row. Then the **SCQA**: four white cards in a 2×2 grid (1 column on phone), each with a green label (SITUATION / COMPLICATION / QUESTION / ANSWER) and grey text.
- **Verdict band:** H2 "Four markets, four different answers", lede, then a 2×2 grid (column gap 48px). Each cell has a top hairline (`--on-green-rule`), a status chip, a very large country name (`clamp(36px,4.4vw,58px)`, white), a bold one-line verdict (white, 18px) and body text in `--on-green-2`. Poland's chip is white with green text and a ✓; the others are translucent white.
- **Chips / pills:** 999px radius, 13.5px, 500. Variants: `ok` (green-soft / green-num, optional ✓ icon), `wait` (amber-soft / amber), `no` (red-soft / red).
- **Exhibit card:** white, 1px `--rule`, 16px radius, padding `clamp(20px,3vw,32px)`. Header: `.label` "Exhibit n", then the title (20px, 500). Footer: source line, 13.5px, `--muted`, with a top hairline.
- **Tables:** header row on a `--panel` background (500 weight, `--ink-2`), 14px cell padding, hairline rows. Highlighted row (Poland, totals) uses `--green-soft`.
- **Comparison bars (all charts):** each row is a flex line with the label left (16.5px) and the value right (`clamp(22px,2.4vw,30px)`, 500, tight tracking), then an 8px track (`--track`, fully rounded) with a fill (`--green-bar` for Poland, `--bar-ctx` for others). Diverging charts get a 2px `--ink` zero marker, negative fills grow left of it, and negative values are shown in `--red`. Rank charts prefix the label with a grey rank number. Legend uses 18×8 rounded swatches.
- **Framework flow (Exhibit 1):** 6 `--panel` tiles (2 per row on phone) with a small uppercase weight in green, a bold name and a grey description. The last tile ("Decision + plan") is solid `--green` with white text.
- **Competition cards (Exhibit 4):** white cards in a 2×2 grid. Label "POLAND · INTENSITY 3 OF 5", then a 5-segment meter (6px rounded segments, filled = `--green-bar`), bullets, and an "Open space:" line under a hairline.
- **Harvey balls (Exhibit 5):** 20×20 SVG with a `#EEEDE8` circle, `#B8B5AB` stroke and a `#2F6A4B` wedge for 0–4 quarters, plus visually hidden "x of 4" text.
- **Stage + product card (Exhibit 8 and Exhibit 11):** `.stage` has a 20px radius, overflow hidden, padding `clamp(16px,5vw,64px)`, and a `::before` layer blurred 28px that holds radial gradients of the four tan tokens over a horizontal tan linear gradient. This imitates Murphy's blurred photo backdrop with no image. Inside sits `.app`, a white card with an 18px radius and shadow `0 30px 70px rgba(70,52,22,.22)`. Its header row has a bold title, an `ok` chip (✓ "Base case", which changes to "Custom scenario" when sliders move) and grey right-aligned meta ("Exhibit 8 · Years 1–3, $M").
- **Sliders:** grouped in a `--panel` box, 3 columns (1 on phone); native range inputs with `accent-color: var(--green)`; value in `--green-num`.
- **Buttons:** primary is `--green` with white text, 10px radius; secondary is white with a 1px `--rule` border.
- **Plan tabs (Exhibit 11, Murphy feature-list style):** a two-column grid. Left is a list of 4 tab buttons, each with a small uppercase date and a large phase name (`clamp(22px,2.2vw,28px)`); inactive ones are `--faint` and the active one is `--ink` with a green date. Right is a stage holding the product card for the selected phase (rows of "key in `--muted`, value in `--ink`" separated by hairlines). Use proper ARIA tabs (`role="tablist"/"tab"/"tabpanel"`, `aria-selected`, arrow-key navigation). Below 900px, hide the tab list and show all four phase cards stacked.
- **Risk list (Exhibit 7):** rows in a `150px | 1fr | 190px` grid (stacked on phone): country, then risk title (600) and mitigation (`--ink-2`), then Likelihood and Impact chips (High = `no`, Med = `wait`, Low = `ok`).
- **Check list (Exhibits 10 and Method):** rows separated by hairlines, each starting with an 18px `--green-soft` circle with a green ✓.
- **Sources:** an ordered list in 2 columns on wide screens.
- **Footer:** a full-bleed `--green` band: "**Next Market** · An independent case study written for a Founder's Associate application." / "Not affiliated with or endorsed by Murphy. Market data as of October 2026."

### 4.5 Motion and accessibility
- Bar fills animate width and left over 0.35s; smooth scroll for anchor links. Turn both off under `prefers-reduced-motion`.
- `:focus-visible` gets a 2px `--green` outline with an offset.
- Every slider has a `<label for>` or `aria-label`.
- The page is complete at rest: no content waits for scroll-triggered animation.

## 5. Page content (section by section)

> **Copy rule:** `reference/index.html` is the fact-checked source of truth for all wording. Copy text from it verbatim. The summary below lists what each section must contain so nothing is missed. Citations `[n]` refer to `SOURCES` in `reference/data.js` (83 numbered sources). Values marked ⟨computed⟩ come from `js/model.js` and must never be hard-coded.
>
> **Citation rule:** every fact has a `[n]` citation. Everything else is labelled as an assumption or as the author's judgement in its exhibit's source line: fees, the flow multiplier, the price-index rule, costs, shares, screen thresholds and ability points, scores, ratings and plan targets.

### 5.1 Summary (`#summary`, inside a panel)
- Eyebrow: `Independent market-entry case · Murphy AI · October 2026`
- H1: **Where should Murphy go next?** (line break) **Poland first, Colombia light.**
- Lede: "I screened 24 countries Murphy doesn't serve yet down to four, then scored those four on market, competition, company fit, financials and risk. Poland has the largest addressable pool and a warm way in through Santander and Revolut. Colombia is close behind on economics. Austria is small but almost free to add from Germany."
- Meta: Shortlist from a 24-country screen · Horizon 2027–2029 · "All figures USD unless noted · every figure is cited or marked as an assumption"
- KPI row: $⟨146⟩M fee pool (Exhibit 5) · ⟨2.0⟩% break-even share (Exhibit 8) · $⟨3.8⟩M 3-year contribution (Exhibit 8) · 3.80 weighted score (Exhibit 10).
- SCQA cards: Situation (14 markets [1]; Santander, Revolut, BBVA [2]; $15M Jul 2025 [3]) · Complication · Question · Answer (Poland pilot Q1 2027; Colombia light, timed to Revolut's 2027 launch [26]; Austria as an add-on from Germany; Saudi Arabia waits).

### 5.1b Verdicts (`#verdicts`, green band)
H2 "Four markets, four different answers". Four cells with chip, country, one-liner and cited body text, verbatim from the reference: Poland (⟨pool⟩, EU's highest NPL [6], Santander Consumer [10], Revolut 5.2M [11]); Colombia (Spanish live [1], BBVA client [2] with a Colombian bank [31], Revolut [26], Mexico live [1]); Austria (~$45M pool, €18.8bn book [64], German live [1], Santander Consumer Austria [66]); Saudi Arabia (0.9% NPL [33], +0.3% growth [32], Saudization [36], UAE market [1]).

### 5.2 Approach (`01 · Approach`)
H2 "Five questions in order, each one able to rule a market out". Exhibit 1 is the framework flow (Market 30%, Competition 20%, Company fit 25%, Financials 15%, Risks 10%, then Decision + plan), with the weights labelled as an assumption. The "Why these four" paragraph points to the screen.

### 5.2b Screen (`02 · Screen`, panel, `id="screen"`)
- H2 **Screening 24 countries leaves four. India drops out and Austria comes in.** Two prose paragraphs explain stage 1 (household debt [55] × bank NPL [58] × price index [57], plus ability to win out of 8) and stage 2 (each country's consumer-credit book and best delinquency figure, run through the same fee-pool model).
- Exhibit 2: a four-step funnel (24 → 15 → top 9 → 4), then the stage-1 table: 15 scored rows (household debt $bn, bank NPL, price index, ability of 8, score, outcome) plus 9 knocked-out rows with their knock-out code (K1 size, K2 NPL under 1%, K3 no way in). Two outcome columns: "Stage 1" (To stage 2 / Cut / knock-out) and "After stage 2 (Exhibit 3)" (Shortlisted / Runner-up / Out, with rank of 9). Do not highlight the final shortlist in this table; a paragraph above it explains that the stage-1 rank is not the final rank (Denmark and Ireland fall because their household debt is mostly mortgages [83][74]). Footnote gives every formula and source and labels thresholds, the 50/50 split and the ability points as assumptions.
- Exhibit 3: the stage-2 table for the top nine (consumer book with local currency and USD, delinquency signal with "proxy" flags, price, fee pool, ability, score, result: Shortlist / Runner-up / Out), then four sensitivity bullets (Poland first at every weighting from 30/70 to 70/30; Austria stays in unless consumer delinquency < ~1.2%; Ireland overtakes Saudi Arabia above ~2.6% or at 70% ability weight; Finland 2.9%, Denmark 3.0%, India 4.2%; why India drops out [47]–[50]). Footnote gives FX [72][73] and the Ireland definition note [75][76].
- Copy both tables verbatim from `reference/index.html` as static HTML. `SCREEN1` and `SCREEN2` in `data.js` hold the same numbers for tests.

### 5.3 Market (`03 · Market`, panel)
- H2 **Poland has the largest fee pool, about one and a half times Colombia's and three times Austria's**
- Exhibit 4: the market table (6.2 below), with a footnote giving dated FX rates [52][53][40][72] and noting that the delinquency definitions differ by country.
- Exhibit 5: the fee-pool comparison chart ⟨computed⟩, with a footnote giving the formula and labelling the multiplier and fee as assumptions and giving the price-index rule (√(GDP per capita ÷ Poland's), cap 1.5) [57]; 79% ≈ midpoint of Murphy's published 76–81% [1].

### 5.4 Competition (`04 · Competition`)
H2 **Every shortlisted market has open space in voice. Saudi Arabia has the least to fill.** Exhibit 6 is four cards (6.3 below); intensity is labelled as the author's judgement.

### 5.5 Company fit (`05 · Company fit`, panel)
H2 **Austria needs almost no product work. Poland has the warmest way in.** Exhibit 7 is the Harvey-ball table from `FIT` (averages 3.4 / 3.4 / 3.8 / 2.6 for PL / CO / AT / SA). The footnote cites [1][18][19][20][68], and the ratings are labelled as judgement.

### 5.6 Financials (`06 · Financials`)
H2 **Poland, Colombia and Austria pay back inside three years. Saudi Arabia doesn't.** The prose says Poland and Colombia both need about 2% break-even share, Austria a little more, and Saudi Arabia over 6%. Exhibit 8 is the product card on the tan stage: sliders (fee 1–6%, step 0.5, default 3, helper cites [51] and [1]; multiplier 1–3×, step 0.25, default 2; Y3 share 1–10%, step 0.5, default 5), a note, Reset, the cumulative chart and the P&L table. The footnote labels the costs and margin as assumptions.

### 5.7 Risks (`07 · Risks`)
H2 **Poland's and Austria's risks are about execution. Saudi Arabia's would change the decision.** Exhibit 9 comes from `RISKS` (11 rows); the footnote says the ratings are judgement and the rules are cited.

### 5.8 Scorecard (`08 · Scorecard`, panel)
H2 **Poland ranks first unless fit or competition carries most of the weight.** Exhibit 10 comes from `DIM`, with weight sliders, the ranked chart and the note.

### 5.9 Entry plan (`09 · Entry plan`)
H2 **Enter Poland through a pilot, not an office.** Exhibit 11 is the tabs from `PH`. Then three side cards (Colombia light [24][26][31]; Austria add-on Q3 2027 [66][68]; Saudi Arabia wait [1][34]), then Exhibit 12, the five triggers (6.4 below).

### 5.10 Method & sources (`10 · Method & sources`, panel)
H2 **How every number was checked**. It explains the three reading tags (Full read / Search extract / Secondary), then the **verification log** table rendered from `VLOG` (51 rows: Claim · Value used · Source · How read · Result), then the numbered source list from `SRC` (83 sources, each with an `id="s{n}"` anchor, opening in a new tab). Footer: "Data checked against sources on 30–31 October 2026."

---

## 6. Data (`js/data.js`)

**Copy `reference/data.js` into `js/data.js` unchanged.** It exports `FX`, `C` (country inputs), `ORDER`, `CURE`, `GM`, `BASE`, `FIT`, `RISKS`, `DIM`, `PH`, `VLOG`, `SRC`, `SCREEN1` and `SCREEN2`. These values were checked against their sources on 30–31 Oct 2026. Don't edit them without re-checking the source and updating `VLOG`.

### 6.1 Model inputs (from `reference/data.js`)
| | Consumer book (local) | FX per USD | Book (USD) | Delinquency signal | Price index* | Entry cost $M Y1/Y2/Y3* |
|---|---|---|---|---|---|---|
| Poland | PLN 237.6bn, Jun 2026 [5] | 3.9473 (NBP, 29 Oct 2026) [52] | ≈ $60.2bn | 5.1% consumer stage 3 [5] | 1.0 | 1.6 / 1.8 / 2.0 |
| Colombia | 28.6% × COP 781.8tn = COP 223.6tn, Mar 2026 [21] | 3,185.01 (TRM, 23 Oct 2026) [53] | ≈ $70.2bn | 4.9% consumer >30 dpd, Aug 2026 [22] | 0.6 | 1.0 / 1.2 / 1.4 |
| Austria | €18,824M bank consumer loans, Sep 2026 [64] | EUR = 1.1145 USD (29 Oct 2026) [72] | ≈ $21.0bn | 3.0% all-loan NPL, 2025 [65] (proxy) | 1.5 | 0.5 / 0.6 / 0.7 |
| Saudi Arabia | SAR 481.1bn, Q1 2026 [32] | 3.75 (peg) [40] | ≈ $128.3bn | 0.9% NPL, top-10 listed banks [33] | 1.1 | 2.2 / 2.4 / 2.6 |

\*Assumptions. The price index follows one rule: √(GDP per capita ÷ Poland's) [57], capped at 1.5, rounded to 1 decimal. Global assumptions: `CURE = 0.79` (≈ midpoint of Murphy's 76–81% [1]), `GM = 0.70`, defaults fee 3%, K 2×, Y3 share 5%.

### 6.2 Market table (Exhibit 2): copy rows verbatim from `reference/index.html`
- **Poland:** PLN 237.6bn (≈$60bn, bank consumer loans, Jun 2026) [5] · +12.1% y/y [5] · 5.1% stage 3; EU's highest bank NPL ratio [6][7] · Erste took control Jan 2026 [8], rebranded Apr 2026 [9]; Revolut 5.2M customers [11].
- **Colombia:** COP 223.6tn (≈$70bn; 28.6% of 781.8tn, Mar 2026) [21] · +4.1% real (Aug 2026) [22] · 4.9% past due (Aug 2026) [22], 7.3% in Nov 2024 [23] · total loans COP 803.4tn (Aug 2026) [22]; analyst sees H2 2026 pressure [23].
- **Saudi Arabia:** SAR 481.1bn (≈$128bn, Q1 2026) [32] · +0.3% [32] · 0.9% NPL top-10 listed banks [33] · 33.33% salary-deduction cap [35]; Tamara (Mar 2025) and Tabby (Nov 2025) BNPL licences [37][38].
- **Austria** (row 3, before Saudi Arabia): €18.8bn (≈$21bn, bank consumer loans to households, Sep 2026) [64] · +5.6% Dec 2025–Sep 2026; +2.0% in 2025 [64] · 3.0% all-loan NPL, 2025 [65], proxy · Santander Consumer Bank Austria €3.75bn book, 397,000 customers [66]; private bankruptcies +5% to 4,728 in H1 2026 [67].

### 6.3 Competition cards (Exhibit 4): copy verbatim from the reference
- **Poland (3/5):** KRUK PLN 3.92bn repaid 2025, +11% [13]; ~PLN 500M digital transformation 2025–29 [14]; SentiOne voicebot −23% call volume [15]; Lekta voicebots at a large Polish bank [16]; ~9,000 agencies, 96% <10 staff [17].
- **Colombia (3/5):** Callbook AI (YC, 2026) [27]; Recordia [28]; Colektia [29]; 81% of credit institutions used AI in 2025 [30].
- **Saudi Arabia (2/5):** 100% Saudization of customer service [36]; Tamara hires collections advisors in Riyadh [39]; lenders liable for outsourced collectors [34].
- **Austria (3/5)** (card 3, before Saudi Arabia): PAIR Finance Vienna office since 2021 [70]; KSV1870 collections and PSD2 account check [80]; German voice-AI platforms such as Famulor [71]. Open space: voice on lenders' own 0–90-day accounts.

### 6.4 Triggers (Exhibit 10)
1. The Polish pilot underperforms at day 90 → move the budget to a full Colombia entry (similar break-even share).
2. Colombian consumer delinquency rises from 4.9% [22] to 6% [23] → Colombia's pool grows about a fifth (6.0 ÷ 4.9); move it up to a full build.
3. A Gulf BNPL lender asks for collections in Saudi Arabia → serve it from the UAE with no local team.
4. Austrian consumer delinquency is below ~1.2% against the 3.0% proxy [65] → Austria drops off; Ireland takes the slot if its consumer NPL is above ~2.6% [75].
5. Polish fees come in at 2% instead of 3% → Poland's break-even share rises from ~2.0% to ~2.9%.

## 7. Model (`js/model.js`): pure functions, no DOM

### 7.1 Formulas
For each country *c*, with slider values `fee` (%), `K` (×) and `share` (Y3 %):

```
bookUSD      = bookLocal / fx
poolM        = bookUSD × stress × K × CURE × (fee/100) × price / 1e6      // $M per year
shares       = [share/5, share×3/5, share] / 100                          // Y1, Y2, Y3
revenue[y]   = poolM × shares[y]                                          // $M
contrib[y]   = revenue[y] × GM − cost[y]                                  // $M
cumulative   = Σ contrib[y]
breakEven%   = cost[2] / (poolM × GM) × 100                               // share needed in Y3
```

Scorecard: normalise weights `w_i / Σw` (guard against Σw = 0), then `score_c = Σ (w_i/Σw) × s_i,c`, sorted descending.

### 7.2 API
```js
export function computeCountry(c, {fee, K, share}) -> {pool, rev:[3], con:[3], cum, be}
export function computeAll(params) -> { PL:{...}, CO:{...}, AT:{...}, SA:{...} }
export function weightedScores(weights /* number[5] */) -> [{code, score}] sorted desc
export function fitAverages() -> [PL, CO, AT, SA]
```

### 7.3 Display rules
- Pool: `$` + integer + `M`. Revenue and contribution: 1 decimal. Break-even: 1 decimal + `%`. Scores: 2 decimals.
- Negative numbers use a true minus sign (`−`, U+2212), e.g. `−$3.1`. Values that round to zero show as `0.0`, never `−0.0`.
- Entry cost shown as `1.6 / 1.8 / 2.0` (always 1 decimal).

### 7.4 Base-case expected values (unit tests must assert these, tolerance ±0.05)
| | Pool $M | Rev Y1 | Rev Y2 | Rev Y3 | Contrib Y1 | Contrib Y2 | Contrib Y3 | Cumulative | Break-even |
|---|---|---|---|---|---|---|---|---|---|
| Poland | 145.5 | 1.46 | 4.37 | 7.28 | −0.58 | 1.26 | 3.09 | **3.77** | 1.96% |
| Colombia | 97.8 | 0.98 | 2.93 | 4.89 | −0.32 | 0.85 | 2.02 | 2.56 | 2.04% |
| Austria | 44.7 | 0.45 | 1.34 | 2.24 | −0.19 | 0.34 | 0.87 | 1.02 | 2.23% |
| Saudi Arabia | 60.2 | 0.60 | 1.81 | 3.01 | −1.78 | −1.14 | −0.49 | −3.41 | 6.17% |

Scorecard base: PL 3.80, AT 3.30, CO 3.25, SA 2.60 (Poland leads Austria by 0.50). Fit averages: 3.4, 3.4, 3.8, 2.6.

Extra tests: with all weights 0 except competition, Saudi Arabia ranks first; with all weights 0 except company fit, Austria ranks first. At fee 2%, Poland's break-even share ≈ 2.95%. At Y3 share 2.5%, Poland's cumulative contribution ≈ −0.82; at 3%, ≈ +0.10.

## 8. Interaction behaviour (`js/main.js`, `js/charts.js`)

1. **On load:** read `BASE`, set slider values, call `renderFinancials()` and `renderScorecard()`, and build the Harvey-ball table and legend.
2. **Financial sliders (`input` event):** update the `<output>` labels (`3.0%`, `2×` / `2.25×`, `5%`), recompute `computeAll`, then update:
   - every element with `data-k="pool-PL"`, `data-k="be-PL"`, `data-k="cum-PL"`, `data-k="fee"`, `data-k="K"` (the summary KPIs and footnotes);
   - the Exhibit 5 pool chart (scale 0 → max × 1.05);
   - the Exhibit 8 cumulative chart (scale `min(0,…)×1.15` → `max(0.5,…)×1.1`, with zero line);
   - the P&L table (Poland row highlighted);
   - the note: "<Leader> leads. <X and Y> are positive over 3 years." (or "No market is positive over 3 years at these settings.").
3. **Reset buttons** restore defaults and re-render.
4. **Weight sliders:** show each weight as a % of the total, recompute scores, re-render the ranked bar chart (with rank numbers 1–4) and the note "<First> ranks first, <gap> points ahead of <Second>."
5. **Tooltips** on every bar row:
   - Pool: name, pool, book $bn, signal %, price index.
   - Cumulative: Y1/Y2/Y3 contribution and break-even share.
   - Rank: weighted score.
6. **Header nav:** an `IntersectionObserver` with `rootMargin:'-35% 0px -55% 0px'` sets `.on` on the current section's link. When the link row overflows (small screens), scroll the `<ol>` horizontally to keep the active link visible (scroll the list, not the page).
8. **Scenario chip:** the Exhibit 8 card header chip reads "Base case" at default slider values and "Custom scenario" otherwise.
9. **Plan tabs:** clicking a phase (or Up/Down arrows) shows its card and fades the others in the list.
7. **Colour rule:** Poland's bar is always `--accent` and everyone else's `--bar-ctx`, whatever the rank. Colour follows the entity, not the position.

---

## 9. Acceptance checklist (Phase 5)

- [ ] `node --test` passes (all values in 7.4).
- [ ] With base settings, the page shows: $146M, 2.0%, $3.8M, 3.80; the P&L table matches 7.4 to 1 decimal.
- [ ] Moving the fee slider to 2% changes the summary KPIs at the top of the page.
- [ ] Setting the Year-3 share to 2.5% makes Poland's cumulative contribution negative (≈ −0.8), and the note updates.
- [ ] Weights: competition 50 and all others 0 → Saudi Arabia ranks first; fit 50 and all others 0 → Austria ranks first; Reset restores Poland first.
- [ ] No horizontal page scroll at 360, 400, 768, 1280 and 1600px (`document.documentElement.scrollWidth === innerWidth`).
- [ ] Design matches section 4: white page, warm panels, green Verdicts band, tan stage behind Exhibits 8 and 11, comparison-row bars; no Murphy logo anywhere; "Independent" labelling visible; no hard-coded colours in components.
- [ ] Plan tabs work with mouse and arrow keys; below 900px all four phases show stacked.
- [ ] Keyboard: Tab reaches every slider and button with a visible focus ring; sliders work with arrow keys.
- [ ] `prefers-reduced-motion` disables transitions and smooth scroll.
- [ ] Every `[n]` citation has a matching source in `SRC`, every source is cited at least once, and all 83 links open in a new tab.
- [ ] No number appears on the page without either a `[n]` citation, a model reference (Exhibits 3, 5, 8, 10) or an "assumption" / "judgement" label.
- [ ] The verification log shows 51 rows and matches `VLOG`.
- [ ] The screen (Exhibits 2–3) shows 24 stage-1 rows (15 scored, 9 knocked out) and 9 stage-2 rows, matching `SCREEN1` / `SCREEN2`.
- [ ] No console errors. Lighthouse Accessibility ≥ 95 and Performance ≥ 90.
- [ ] `<title>Murphy's Next Market</title>` and a meta description are set; Open Graph title and description added for link previews.

---

## 10. README contents (ask the AI to write this)

- What the site is and who it's for.
- How to run it: install the VS Code "Live Server" extension → right-click `index.html` → Open with Live Server.
- How to test: `node --test`.
- How to change assumptions: edit `js/data.js` (countries, costs, scores); the page and KPIs update automatically.
- How to deploy: GitHub Pages (Settings → Pages → deploy from branch, root), or drag the folder into Netlify, or `vercel` in the folder.
- Disclaimer: independent case study, not affiliated with Murphy.

---

## 11. Optional upgrades (after v1 works)

1. **Shareable scenarios:** encode slider values in the URL hash (`#fee=2.5&k=1.75&share=4`) so a founder can send a scenario back.
2. **Download the model:** a button that builds a CSV of the P&L table client-side.
3. **Sensitivity tornado:** a small chart showing how Poland's 3-year contribution moves when each assumption is changed ±25%.
4. **Print stylesheet:** `@media print` that hides sliders and fits each exhibit on a page.
5. **Dark mode:** add a dark palette (deep green-black surfaces, the same green accents) behind a `data-theme` toggle, if you want it.
