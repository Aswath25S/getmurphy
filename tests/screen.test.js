import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SCREEN_DETAIL, SENSITIVITY} from '../js/data.js';
import {runStage1, runStage2, runScreen, thresholdToEnter, householdDebt, priceIndex, abilityOf, describeChange, REGIONS} from '../js/screen.js';

const TOL = 0.01;
const near = (actual, expected, label, tol = TOL) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${label}: expected ${expected} ± ${tol}, got ${actual}`);
const names = codes => codes.map(c => SCREEN_DETAIL.find(r => r.code === c).name);

// Section 3.3 of SCREENING_PAGE_SPEC.md
test('default stage 1: 15 survivors, 9 knocked out; Austria, Poland, Denmark on top; Morocco last', () => {
  const {survivors, knockedOut, ranked} = runStage1({});
  assert.equal(survivors.length, 15);
  assert.equal(knockedOut.length, 9);
  [['AT', 0.99], ['PL', 0.88], ['DK', 0.84]].forEach(([c, v], i) => { assert.equal(ranked[i].code, c); near(ranked[i].score, v, c); });
  assert.equal(ranked.at(-1).code, 'MA');
  near(ranked.at(-1).score, 0.20, 'MA');
});

test('knock-outs: K2 six countries, K1 Uruguay and Egypt, K3 Hungary', () => {
  const ko = Object.fromEntries(runStage1({}).knockedOut.map(k => [k.code, k.ko]));
  ['BE', 'SE', 'NO', 'CH', 'CA', 'NZ'].forEach(c => assert.equal(ko[c], 'K2', c));
  ['UY', 'EG'].forEach(c => assert.equal(ko[c], 'K1', c));
  assert.equal(ko.HU, 'K3');
});

test('default stage 2 scores and fee pools', () => {
  const s2 = runStage2({});
  const exp = [['PL', 0.88, 146], ['CO', 0.77, 98], ['AT', 0.70, 45], ['SA', 0.52, 60], ['IE', 0.47, 23],
    ['GR', 0.42, 40], ['DK', 0.38, 21], ['FI', 0.34, 29], ['IN', 0.29, 51]];
  assert.deepEqual(s2.map(r => r.code), exp.map(e => e[0]));
  exp.forEach(([c, score, pool], i) => { near(s2[i].score, score, c); assert.equal(Math.round(s2[i].feePoolUSDm), pool, `${c} pool`); });
  assert.deepEqual(s2.map(r => r.result), ['Shortlisted', 'Shortlisted', 'Shortlisted', 'Shortlisted', 'Runner-up', 'Out', 'Out', 'Out', 'Out']);
});

test('weights: 30% → PL, AT, CO, IE; 70% → PL, CO, AT, SA (matches SENSITIVITY.weights)', () => {
  assert.deepEqual(runScreen({wA: 0.3}).shortlist, ['PL', 'AT', 'CO', 'IE']);
  assert.deepEqual(runScreen({wA: 0.7}).shortlist, ['PL', 'CO', 'AT', 'SA']);
  Object.entries(SENSITIVITY.weights).forEach(([k, list]) =>
    assert.deepEqual(runScreen({wA: +k.split('/')[0] / 100}).shortlist, list, k));
});

test('signal overrides: Austria at 1.1% drops out; Ireland at 2.7% enters', () => {
  assert.ok(!runScreen({signalOverrides: {AT: 0.011}}).shortlist.includes('AT'));
  assert.ok(runScreen({signalOverrides: {IE: 0.027}}).shortlist.includes('IE'));
});

test('SENSITIVITY thresholds match where the shortlist flips (AT, FI, DK, IN to ±0.1 pt)', () => {
  const inAt = (code, v) => runScreen({signalOverrides: {[code]: v}}).shortlist.includes(code);
  const {dropsOutBelow} = thresholdToEnter('AT');
  assert.ok(!inAt('AT', dropsOutBelow - 0.001) && inAt('AT', dropsOutBelow + 0.001), 'AT');
  ['FI', 'DK', 'IN'].forEach(c => {
    const t = thresholdToEnter(c).entersAbove;
    assert.ok(!inAt(c, t - 0.001) && inAt(c, t + 0.001), `${c} flips at ${t}`);
  });
});

// The stored Ireland (2.6%) and Greece (13.8%) figures are above the flip point the section 3.2 formulas give
// (about 2.48% and 12.96%). They remain true statements ("enters above"), just not tight.
test('SENSITIVITY thresholds for IE and GR are safe upper bounds', () => {
  const inAt = (code, v) => runScreen({signalOverrides: {[code]: v}}).shortlist.includes(code);
  [['IE', 0.0247, 0.0249], ['GR', 0.1295, 0.1297]].forEach(([c, below, above]) => {
    assert.ok(!inAt(c, below) && inAt(c, above), `${c} flips between ${below} and ${above}`);
    assert.ok(inAt(c, thresholdToEnter(c).entersAbove + 0.0001), `${c} is in just above the stored threshold`);
  });
});

// The formulas in section 3.2 must reproduce the stored values.
test('formulas reproduce the stored stage-1 values for all 15 scored countries', () => {
  const ranked = runStage1({}).ranked;
  SCREEN_DETAIL.filter(r => r.stage1Score != null).forEach(r => {
    const s = ranked.find(x => x.code === r.code);
    near(householdDebt(r), r.householdDebtUSDbn, `${r.code} debt`, 0.05);
    near(priceIndex(r), r.priceIndex, `${r.code} price`, 0.005);
    assert.equal(abilityOf(r), r.abilityTotal, `${r.code} ability`);
    near(s.attractiveness, r.attractiveness, `${r.code} attractiveness`, 0.002);
    near(s.score, r.stage1Score, `${r.code} score`, 0.002);
    assert.equal(s.rank, r.stage1Rank, `${r.code} rank`);
  });
});

test('formulas reproduce the stored stage-2 values for the top nine', () => {
  const s2 = runStage2({});
  SCREEN_DETAIL.filter(r => r.stage2).forEach(r => {
    const x = s2.find(y => y.code === r.code);
    near(x.feePoolUSDm, r.stage2.feePoolUSDm, `${r.code} pool`, 0.15);
    near(x.score, r.stage2.score, `${r.code} score`, 0.002);
    assert.equal(x.rank, r.stage2.rank, `${r.code} rank`);
    assert.equal(x.result, r.stage2.result, `${r.code} result`);
  });
});

test('a country without stage-2 data in the top N never reaches the shortlist', () => {
  const r = runScreen({topN: 12});
  assert.ok(r.excluded.length > 0);
  r.excluded.forEach(c => assert.ok(!r.shortlist.includes(c) && r.runnerUp !== c, c));
});

test('region grouping covers all 24 countries exactly once', () => {
  const all = REGIONS.flatMap(([, codes]) => codes);
  assert.equal(all.length, 24);
  assert.deepEqual([...all].sort(), SCREEN_DETAIL.map(r => r.code).sort());
});

test('describeChange', () => {
  assert.equal(describeChange(['PL', 'CO', 'AT', 'SA'], ['PL', 'AT', 'CO', 'IE']), 'Ireland replaces Saudi Arabia.');
  assert.equal(describeChange(['PL', 'CO', 'AT', 'SA'], ['PL', 'CO', 'AT', 'SA']), 'Same shortlist as the base case.');
  assert.deepEqual(names(['PL']), ['Poland']);
});
