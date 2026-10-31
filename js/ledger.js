// A presentation ledger in integer $000 units. Calculate from displayed inputs
// so every visible year, cost subtraction and total reconciles exactly.
import {GM} from './data.js';
export function financialLedger(result, costs) {
  const revenue = result.rev.map(v => Math.round(v * 1000));
  // Integer basis points avoid binary half-rounding errors (e.g. 1455 × 0.7).
  const marginBps = Math.round(GM * 10000);
  const gross = revenue.map(v => Math.floor((v * marginBps + 5000) / 10000));
  const cost = costs.map(v => Math.round(v * 1000));
  const contribution = gross.map((v, i) => v - cost[i]);
  const total = values => values.reduce((a, b) => a + b, 0);
  return {revenue, gross, cost, contribution, totals: {
    revenue: total(revenue), gross: total(gross), cost: total(cost), contribution: total(contribution),
  }};
}
export const ledgerValue = units => (units < 0 ? '−' : '') + (Math.abs(units) / 1000).toFixed(3);
export const LEDGER_NOTE = 'Table in $M, rounded to $1,000 before table arithmetic so all rows and columns reconcile. Gross margin is rounded after applying the margin to displayed revenue. Charts, headline figures and CSV use full precision; small rounding differences can occur.';

// Largest-remainder allocation of percentage tenths, preserving a 100.0% total.
export function displayedWeights(weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  if (!sum) return weights.map(() => 0);
  const exact = weights.map(v => v / sum * 1000), units = exact.map(Math.floor);
  let left = 1000 - units.reduce((a, b) => a + b, 0);
  const order = exact.map((v, i) => ({i, fraction: v - units[i]})).sort((a, b) => b.fraction - a.fraction || a.i - b.i);
  for (let n = 0; n < left; n++) units[order[n].i]++;
  return units.map(v => v / 10);
}
