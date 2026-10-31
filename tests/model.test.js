import {test} from 'node:test';
import assert from 'node:assert/strict';
import {BASE, DIM, C, ORDER, SCREEN1, SCREEN2} from '../js/data.js';
import {computeAll, weightedScores, baseWeights, fitAverages, fmt, money, isBase} from '../js/model.js';

const TOL = 0.05;
const near = (actual, expected, label) =>
  assert.ok(Math.abs(actual - expected) <= TOL, `${label}: expected ${expected} ± ${TOL}, got ${actual}`);

// Section 7.4 of BUILD_SPEC.md
const EXPECTED = {
  PL: {pool: 145.5, rev: [1.46, 4.37, 7.28], con: [-0.58, 1.26, 3.09], cum: 3.77, be: 1.96},
  CO: {pool: 97.8, rev: [0.98, 2.93, 4.89], con: [-0.32, 0.85, 2.02], cum: 2.56, be: 2.04},
  AT: {pool: 44.7, rev: [0.45, 1.34, 2.24], con: [-0.19, 0.34, 0.87], cum: 1.02, be: 2.23},
  SA: {pool: 60.2, rev: [0.60, 1.81, 3.01], con: [-1.78, -1.14, -0.49], cum: -3.41, be: 6.17},
};

test('base case matches the table in 7.4', () => {
  const m = computeAll(BASE);
  for (const [code, e] of Object.entries(EXPECTED)) {
    near(m[code].pool, e.pool, `${code} pool`);
    e.rev.forEach((v, y) => near(m[code].rev[y], v, `${code} rev Y${y + 1}`));
    e.con.forEach((v, y) => near(m[code].con[y], v, `${code} contrib Y${y + 1}`));
    near(m[code].cum, e.cum, `${code} cumulative`);
    near(m[code].be, e.be, `${code} break-even`);
  }
});

test('base-case headline KPIs', () => {
  const m = computeAll(BASE);
  assert.equal(Math.round(m.PL.pool), 146);
  assert.equal(m.PL.be.toFixed(1), '2.0');
  assert.equal(m.PL.cum.toFixed(1), '3.8');
});

test('Poland break-even share at a 2% fee is about 2.95%', () => {
  near(computeAll({...BASE, fee: 2}).PL.be, 2.95, 'PL break-even at fee 2%');
});

test('Poland cumulative contribution flips sign between 2.5% and 3% Y3 share', () => {
  near(computeAll({...BASE, share: 2.5}).PL.cum, -0.82, 'PL cum at share 2.5%');
  near(computeAll({...BASE, share: 3}).PL.cum, 0.10, 'PL cum at share 3%');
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

test('screen: 24 countries, 15 scored + 9 knocked out, top nine re-tested', () => {
  assert.equal(SCREEN1.rank.length, 15);
  assert.equal(Object.keys(SCREEN1.ko).length, 9);
  assert.equal(SCREEN2.rank.length, 9);
  assert.deepEqual(SCREEN2.rank.slice(0, 4).sort(), [...ORDER].sort(), 'stage-2 top four is the shortlist');
});

test('stage-2 fee pools match the model for the shortlist', () => {
  const m = computeAll(BASE);
  ORDER.forEach(c => near(m[c].pool, SCREEN2.res[c].pool, `${c} pool`));
  ORDER.forEach(c => near(C[c].book / 1e9, SCREEN2.res[c].book, `${c} book $bn`));
});
