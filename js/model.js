// model.js: pure functions for the market-entry model. No DOM access, so it runs in the browser and under node --test.
import {C, ORDER, CURE, GM, FIT, DIM, BASE} from './data.js';

// Year 1 is a fifth of the year-3 share, year 2 three-fifths (assumption, see Exhibit 6).
const RAMP = [1/5, 3/5, 1];

// One country's 3-year economics. fee and share are percentages, K is the flow multiplier.
export function computeCountry(c, {fee, K, share}) {
  const pool = c.book * c.stress * K * CURE * (fee / 100) * c.price / 1e6;  // $M per year
  const rev = RAMP.map(r => pool * share * r / 100);
  const con = rev.map((v, y) => v * GM - c.cost[y]);
  const cum = con.reduce((a, b) => a + b, 0);
  const be = c.cost[2] / (pool * GM) * 100;                                // Y3 share needed to cover the Y3 team
  return {pool, rev, con, cum, be};
}

export function computeAll(params) {
  return Object.fromEntries(ORDER.map(code => [code, computeCountry(C[code], params)]));
}

export function isBase({fee, K, share}) {
  return fee === BASE.fee && K === BASE.K && share === BASE.share;
}

// weights: one number per DIM row, in DIM order. Returns [{code, score}] sorted best first.
export function weightedScores(weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const norm = weights.map(w => sum > 0 ? w / sum : 0);
  return ORDER
    .map((code, j) => ({code, score: DIM.reduce((a, d, i) => a + norm[i] * d[3][j], 0)}))
    .sort((a, b) => b.score - a.score);
}

export const baseWeights = () => DIM.map(d => d[2]);

// Average Harvey-ball rating per country (0–4), in ORDER.
export function fitAverages() {
  return ORDER.map((_, j) => FIT.reduce((a, row) => a + row[1][j], 0) / FIT.length);
}

// Display helpers (section 7.3): true minus sign, and no "−0.0".
export const MINUS = '−';
const sign = (v, s) => (v < 0 && Number(s) !== 0 ? MINUS : '');

export function fmt(v, d = 1) {
  const s = Math.abs(v).toFixed(d);
  return sign(v, s) + s;
}

export function money(v, d = 1) {
  const s = Math.abs(v).toFixed(d);
  return sign(v, s) + '$' + s + 'M';
}
