import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {SCREEN_DETAIL} from '../js/data.js';
import {runStage1, runStage2, runScreen, thresholdToEnter, householdDebt, priceIndex, abilityOf, describeChange, REGIONS} from '../js/screen.js';

const TOL = 1e-9;
const AUDIT = JSON.parse(readFileSync(new URL('../audit/recalculated.json', import.meta.url), 'utf8'));
const near = (actual, expected, label, tol = TOL) =>
  assert.ok(Math.abs(actual - Number(expected)) <= tol, `${label}: expected ${expected} ± ${tol}, got ${actual}`);
const names = codes => codes.map(c => SCREEN_DETAIL.find(r => r.code === c).name);

// Published base-case regression values; raw inputs live in data.js.
test('default stage 1: 15 survivors, 9 knocked out; Austria, Poland, Denmark on top; Romania last', () => {
  const {survivors, knockedOut, ranked} = runStage1({});
  assert.equal(survivors.length, 15);
  assert.equal(knockedOut.length, 9);
  [['AT', 0.99], ['PL', 0.88], ['DK', 0.84]].forEach(([c, v], i) => { assert.equal(ranked[i].code, c); near(ranked[i].score, v, c, 0.01); });
  assert.equal(ranked.at(-1).code, 'RO');
  near(ranked.at(-1).score, AUDIT.screen.stage1.at(-1).score, 'RO');
});

test('knock-outs: K2 six countries, K1 Uruguay and Egypt, K3 Hungary', () => {
  const ko = Object.fromEntries(runStage1({}).knockedOut.map(k => [k.code, k.ko]));
  ['BE', 'SE', 'NO', 'CH', 'CA', 'NZ'].forEach(c => assert.equal(ko[c], 'K2', c));
  ['UY', 'EG'].forEach(c => assert.equal(ko[c], 'K1', c));
  assert.equal(ko.HU, 'K3');
});

test('default stage 2 scores and fee pools', () => {
  const s2 = runStage2({});
  const exp = AUDIT.screen.stage2;
  assert.deepEqual(s2.map(r => r.code), exp.map(e => e.code));
  exp.forEach((r, i) => {
    near(s2[i].score, r.score, r.code + ' score');
    near(s2[i].feePoolUSDm, r.pool, r.code + ' pool');
  });
  assert.deepEqual(s2.map(r => r.result), ['Shortlisted', 'Shortlisted', 'Shortlisted', 'Shortlisted', 'Runner-up', 'Out', 'Out', 'Out', 'Out']);
});

test('weights: 30% → PL, AT, CO, IE; 70% → PL, CO, AT, SA', () => {
  assert.deepEqual(runScreen({wA: 0.3}).shortlist, ['PL', 'AT', 'CO', 'IE']);
  assert.deepEqual(runScreen({wA: 0.7}).shortlist, ['PL', 'CO', 'AT', 'SA']);

});

test('signal overrides: Austria at 1.1% drops out; Ireland at 2.7% enters', () => {
  assert.ok(!runScreen({signalOverrides: {AT: 0.011}}).shortlist.includes('AT'));
  assert.ok(runScreen({signalOverrides: {IE: 0.027}}).shortlist.includes('IE'));
});

test('calculated thresholds bracket entry for all stage-2 candidates', () => {
  for (const code of ['AT', 'IE', 'FI', 'DK', 'IN', 'GR']) {
    const threshold = thresholdToEnter(code);
    assert.ok(threshold > 0 && threshold < 1, code);
    assert.ok(!runScreen({signalOverrides: {[code]: threshold - 1e-7}}).shortlist.includes(code), code + ' below');
    assert.ok(runScreen({signalOverrides: {[code]: threshold + 1e-7}}).shortlist.includes(code), code + ' above');
  }
  near(thresholdToEnter('IE'), AUDIT.thresholds.IE, 'Ireland threshold');
  near(thresholdToEnter('GR'), AUDIT.thresholds.GR, 'Greece threshold');
  assert.equal(thresholdToEnter('RO'), null);
});

test('custom stress scenario reflects the audited inputs', () => {
  assert.deepEqual(runScreen({wA: 0.8, minNPL: 0.5}).shortlist, ['PL', 'CO', 'SA', 'AT']);
});

test('all primary slider combinations produce finite scores and consistent shortlists', () => {
  for (let weight = 20; weight <= 80; weight += 10) {
    for (let debt = 20; debt <= 80; debt += 10) {
      for (let npl = 5; npl <= 20; npl++) {
        const r = runScreen({wA: weight / 100, minDebt: debt, minNPL: npl / 10});
        for (const row of [...r.stage1.ranked, ...r.stage2]) assert.ok(Number.isFinite(row.score));
        assert.equal(new Set(r.shortlist).size, r.shortlist.length);
        assert.deepEqual(r.shortlist, r.stage2.slice(0, 4).map(s => s.code));
      }
    }
  }
  assert.deepEqual(runScreen({minDebt: 1e9}).shortlist, []);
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
