import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseScenario, scenarioURL} from '../js/scenario.js';
import {financialCSV} from '../js/export.js';
import {BASE, C, ORDER, GM, CURE} from '../js/data.js';
import {computeAll} from '../js/model.js';

const defaults = {fee: 3, share: 5};
const rules = {fee: {min: 1, max: 6, step: 0.5}, share: {min: 1, max: 10, step: 0.5}};
test('shared scenarios validate bounds, non-numbers and slider steps', () => {
  assert.deepEqual(parseScenario('?fin.fee=2&fin.share=2.5', 'fin', defaults, rules), {fee: 2, share: 2.5});
  for (const bad of ['', 'NaN', 'Infinity', 'no', '-1', '100']) {
    assert.equal(parseScenario(`?fin.fee=${bad}`, 'fin', defaults, rules).fee, 3);
  }
  assert.equal(parseScenario('?fin.fee=2.3', 'fin', defaults, rules).fee, 2.5);
});
test('scenario links round-trip, retain anchors and unrelated parameters, and reset cleanly', () => {
  const url = scenarioURL('https://example.test/framework/financials?ref=case#model', 'fin', {fee: 2, share: 2.5}, defaults);
  assert.deepEqual(parseScenario(url.search, 'fin', defaults, rules), {fee: 2, share: 2.5});
  assert.equal(url.hash, '#model');
  assert.equal(url.searchParams.get('ref'), 'case');
  const reset = scenarioURL(url.href, 'fin', defaults, defaults);
  assert.equal(reset.search, '?ref=case');
});
test('CSV exports all years with the chosen scenario and reconciles contribution', () => {
  const params = {...BASE, fee: 2, share: 2.5};
  const csv = financialCSV(params);
  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 15);
  assert.match(lines[1], /"Success fee \(%\)","2"/);
  const results = computeAll(params);
  ORDER.forEach((code, i) => {
    const year3 = lines[3 + i * 3 + 2].split(',').map(s => s.slice(1, -1));
    assert.equal(year3[0], C[code].name);
    assert.equal(+year3[5], results[code].rev[2] * GM - C[code].cost[2]);
    assert.equal(+year3[6], results[code].cum);
    const pool = +year3[9] * 1000 * (+year3[10] / 100) * params.K * CURE * params.fee / 100 * +year3[11];
    assert.ok(Math.abs(pool-results[code].pool) < 1e-9);
    assert.equal(+year3[8], results[code].be3);
  });
});
