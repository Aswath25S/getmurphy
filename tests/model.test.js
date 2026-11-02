import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BASE, DIM, C, ORDER, RISKS} from '../js/data.js';
import {baseScreen} from '../js/screen.js';
import {computeAll, weightedScores, baseWeights, fitAverages, fmt, money, isBase} from '../js/model.js';

const TOL = 1e-9;
const near = (actual, expected, label, tolerance = TOL) =>
  assert.ok(Math.abs(actual - Number(expected)) <= tolerance, `${label}: expected ${expected} ± ${tolerance}, got ${actual}`);
const AUDIT = JSON.parse(readFileSync(new URL('../audit/recalculated.json', import.meta.url), 'utf8'));
const EXPECTED = AUDIT.financials;

test('base case matches the independent Decimal calculation', () => {
  const m = computeAll(BASE);
  for (const [code, e] of Object.entries(EXPECTED)) {
    near(m[code].pool, e.pool, `${code} pool`);
    e.rev.forEach((v, y) => near(m[code].rev[y], v, `${code} rev Y${y + 1}`));
    e.con.forEach((v, y) => near(m[code].con[y], v, `${code} contrib Y${y + 1}`));
    near(m[code].cum, e.cum, `${code} cumulative`);
    near(m[code].be, e.be, `${code} break-even`);
    near(m[code].be3, e.be3, `${code} cumulative break-even`);
  }
});

test('base-case headline KPIs', () => {
  const m = computeAll(BASE);
  assert.equal(Math.round(m.PL.pool), 146);
  assert.equal(m.PL.be.toFixed(1), '2.0');
  assert.equal(m.PL.cum.toFixed(1), '3.8');
});

test('Poland break-even share at a 2% fee is about 2.95%', () => {
  near(computeAll({...BASE, fee: 2}).PL.be, 2.95, 'PL break-even at fee 2%', 0.01);
});

test('Poland cumulative contribution flips sign between 2.5% and 3% Y3 share', () => {
  near(computeAll({...BASE, share: 2.5}).PL.cum, -0.82, 'PL cum at share 2.5%', 0.01);
  near(computeAll({...BASE, share: 3}).PL.cum, 0.10, 'PL cum at share 3%', 0.01);
});

test('base scorecard: PL 3.80, AT 3.30, CO 3.25, SA 2.60', () => {
  const s = weightedScores(baseWeights());
  assert.deepEqual(s.map(r => r.code), ['PL', 'AT', 'CO', 'SA']);
  [3.80, 3.30, 3.25, 2.60].forEach((v, i) => near(s[i].score, v, `${s[i].code} score`));
  near(s[0].score - s[1].score, 0.50, 'PL lead over AT');
});

test('weights are normalised, so scaling them changes nothing', () => {
  const a = weightedScores(baseWeights()), b = weightedScores(baseWeights().map(w => w * 3));
  a.forEach((r, i) => near(b[i].score, r.score, r.code));
});

test('competition-only weighting puts Saudi Arabia first', () => {
  const w = DIM.map(d => (d[0] === 'competition' ? 50 : 0));
  assert.equal(weightedScores(w)[0].code, 'SA');
});

test('fit-only weighting puts Austria first', () => {
  const w = DIM.map(d => (d[0] === 'fit' ? 50 : 0));
  assert.equal(weightedScores(w)[0].code, 'AT');
});

test('all-zero weights do not divide by zero', () => {
  const s = weightedScores(DIM.map(() => 0));
  s.forEach(r => assert.equal(r.score, 0));
});

test('fit averages are 3.4, 3.4, 3.8, 2.6', () => {
  fitAverages().forEach((v, i) => near(v, [3.4, 3.4, 3.8, 2.6][i], `fit ${i}`));
});

test('isBase recognises the default sliders only', () => {
  assert.ok(isBase(BASE));
  assert.ok(!isBase({...BASE, K: 2.25}));
});

test('display helpers use a true minus and never show −0.0', () => {
  assert.equal(fmt(-3.06), '−3.1');
  assert.equal(fmt(-0.03), '0.0');
  assert.equal(fmt(2.02), '2.0');
  assert.equal(money(-3.06), '−$3.1M');
  assert.equal(money(-0.01), '$0.0M');
  assert.equal(money(146, 0), '$146M');
});

test('screen and main model share exactly the same shortlist fee pools and books', () => {
  const screen = baseScreen();
  assert.equal(screen.stage1.ranked.length, 15);
  assert.equal(screen.stage1.knockedOut.length, 9);
  assert.equal(screen.stage2.length, 9);
  assert.deepEqual([...screen.shortlist].sort(), [...ORDER].sort());
  const model = computeAll(BASE);
  ORDER.forEach(code => assert.equal(screen.stage2.find(r => r.code === code).feePoolUSDm, model[code].pool));
});

// The scorecard headline: "Poland ranks first unless fit or competition outweighs market and financials combined".
test('scorecard headline holds for every slider combination', () => {
  const W = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  for (const market of W) for (const competition of W) for (const fit of W) for (const finance of W) for (const risk of W) {
    const w = [market, competition, fit, finance, risk];
    if (!w.some(Boolean)) continue;
    const s = weightedScores(w), best = s[0].score, pl = s.find(r => r.code === 'PL').score;
    if (pl < best - 1e-12) {
      assert.ok(fit > market + finance || competition > market + finance, `Poland not first at ${w.join('/')} → ${s[0].code}`);
    }
  }
});

// The Austria risk text quotes the pool share in words; keep it in step with the model.
test('Austria risk text quotes the modelled pool share', () => {
  const m = computeAll(BASE), share = Math.round(m.AT.pool / m.PL.pool * 100);
  const text = RISKS.find(r => r[0] === 'Austria' && r[1] === 'A small pool')[2];
  assert.match(text, new RegExp(`about ${share}% of Poland`));
});

// The scorecard intro says Poland stays first in "about nine out of ten" slider combinations.
test('Poland is first in about nine of ten slider combinations', () => {
  const W = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50];
  let total = 0, first = 0;
  for (const a of W) for (const b of W) for (const c of W) for (const d of W) for (const e of W) {
    const w = [a, b, c, d, e];
    if (!w.some(Boolean)) continue;
    const s = weightedScores(w);
    total++;
    if (s.find(r => r.code === 'PL').score >= s[0].score - 1e-12) first++;
  }
  assert.ok(first / total >= 0.85 && first / total < 0.95, `Poland first in ${(first / total * 100).toFixed(1)}%`);
});
