import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, writeFile} from 'node:fs/promises';
import {BASE, CURE, GM, FX, C, ORDER, SCREEN_DETAIL, FIT, DIM} from '../js/data.js';
import {computeAll, weightedScores, baseWeights, fitAverages} from '../js/model.js';
import {baseScreen, thresholdToEnter} from '../js/screen.js';

const raw = {fx: FX, base: BASE, cure: CURE, margin: GM, order: ORDER,
  costs: Object.fromEntries(ORDER.map(c => [c, C[c].cost])), fit: FIT, dimensions: DIM,
  // Exclude getters: Python must derive USD conversions and prices from raw inputs.
  records: SCREEN_DETAIL.map(r => ({...r, ...(r.stage2 ? {stage2: Object.fromEntries(Object.entries(r.stage2).filter(([k]) => !['price', 'bookUSDbn'].includes(k)))} : {})})),
};
const proc = spawnSync('python3', ['scripts/recalculate.py'], {input: JSON.stringify(raw), encoding: 'utf8', maxBuffer: 12 * 1024 * 1024});
if (proc.status !== 0) throw new Error(proc.stderr);
const audit = JSON.parse(proc.stdout), model = computeAll(BASE), screen = baseScreen();
let checks = 0;
const near = (a, b, context) => {
  assert.ok(Math.abs(a - Number(b)) <= 1e-9, `${context}: JS=${a}, Decimal=${b}`);
  checks++;
};
ORDER.forEach((code, j) => {
  for (const key of ['pool', 'cum', 'be', 'be3']) near(model[code][key], audit.financials[code][key], `${code}.${key}`);
  for (const key of ['rev', 'con']) model[code][key].forEach((v, i) => near(v, audit.financials[code][key][i], `${code}.${key}.${i}`));
  near(fitAverages()[j], audit.fit[code], `${code}.fit`);
});
assert.deepEqual(screen.shortlist, audit.screen.shortlist);
for (const [key, rows] of [['stage1', screen.stage1.ranked], ['stage2', screen.stage2]]) {
  assert.deepEqual(rows.map(r => r.code), audit.screen[key].map(r => r.code));
  rows.forEach((r, i) => {near(r.score, audit.screen[key][i].score, `${key}.${r.code}.score`); if (key === 'stage2') near(r.feePoolUSDm, audit.screen[key][i].pool, `${r.code}.pool`);});
}
weightedScores(baseWeights()).forEach((r, i) => {assert.equal(r.code, audit.scores[i].code); near(r.score, audit.scores[i].score, r.code + '.score');});
Object.entries(audit.thresholds).forEach(([code, v]) => near(thresholdToEnter(code), v, `${code}.threshold`));
for (const scenario of audit.financialGrid) {
  const values = computeAll(scenario.params);
  ORDER.forEach(code => ['pool', 'cum', 'be', 'be3'].forEach(key => near(values[code][key], scenario.values[code][key], `${code}.${key} ${JSON.stringify(scenario.params)}`)));
}
const {financialGrid, ...summary} = audit;
summary.verification = {method: 'Independent Python Decimal, 45-digit precision; JavaScript comparison tolerance 1e-9.', checks, financialScenarios: financialGrid.length, date: '2026-10-31'};
await mkdir('audit', {recursive: true});
await writeFile('audit/inputs.json', JSON.stringify(raw, null, 2) + '\n');
await writeFile('audit/recalculated.json', JSON.stringify(summary, null, 2) + '\n');
await import('./write-audit-report.mjs');
console.log(`Independent Decimal audit passed: ${checks} comparisons, ${financialGrid.length} financial scenarios, 24-country screen, fit scores, scorecard and six thresholds.`);
