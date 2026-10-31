// screen.js: pure functions for the 24-country screen (framework/screening.html). No DOM access.
import {SCREEN_DETAIL, BASE, priceIndexOf} from './data.js';
import {computeCountry} from './model.js';

export const BASE_SCREEN = {minDebt: 40, minNPL: 1.0, wA: 0.5, topN: 9};
export const SHORTLIST_SIZE = 4;
const BY_CODE = Object.fromEntries(SCREEN_DETAIL.map(r => [r.code, r]));
export const record = code => BY_CODE[code];

// Stage-2 sources by country: [book, delinquency signal] (SCREENING_PAGE_SPEC.md).
export const STAGE2_SOURCES = Object.fromEntries(SCREEN_DETAIL.filter(r => r.stage2)
  .map(r => [r.code, [r.stage2.bookSource, r.stage2.signalSource]]));

// Display grouping for the long list. Plain geography (EU membership, continent), not model data.
export const REGIONS = [
  ['EU', ['PL', 'RO', 'CZ', 'GR', 'AT', 'BE', 'IE', 'SE', 'DK', 'FI', 'HU']],
  ['Rest of Europe', ['NO', 'CH', 'TR']],
  ['Americas', ['CO', 'PE', 'UY', 'CA']],
  ['Middle East & Africa', ['SA', 'EG', 'MA', 'ZA']],
  ['Asia-Pacific', ['IN', 'NZ']],
];

// Why a country is on the long list, read from its ability points: a border with a live Murphy market,
// a Murphy client lending there, or neither (a large market worth testing).
export function listReasons(r) {
  const out = [];
  if (r.ability.neighbour[0] > 0) out.push('neighbour');
  if (r.ability.client[0] > 0) out.push('client');
  return out.length ? out : ['large'];
}

export const householdDebt = r => (r.hhDebtPctGDP == null ? null : r.hhDebtPctGDP / 100 * r.gdpUSDm / 1000);  // $bn
export const priceIndex = priceIndexOf;
export const abilityOf = r => r.ability.language[0] + r.ability.rules[0] + r.ability.client[0] + r.ability.neighbour[0];

// First knock-out that applies, or null. Uruguay has no household-debt figure, so it always fails K1.
export function knockOut(r, {minDebt = BASE_SCREEN.minDebt, minNPL = BASE_SCREEN.minNPL} = {}) {
  const debt = householdDebt(r);
  if (debt == null || debt < minDebt) return 'K1';
  if (r.bankNPL == null || r.bankNPL < minNPL) return 'K2';
  if (r.ability.language[0] === 0 && r.ability.client[0] === 0 && r.ability.neighbour[0] === 0) return 'K3';
  return null;
}

// Log-scale values to 0–1 across the set.
function logScale(values) {
  if (!values.length) return [];
  const ln = values.map(Math.log), lo = Math.min(...ln), hi = Math.max(...ln);
  return ln.map(v => (hi > lo ? (v - lo) / (hi - lo) : 1));
}

export function runStage1({minDebt = BASE_SCREEN.minDebt, minNPL = BASE_SCREEN.minNPL, wA = BASE_SCREEN.wA} = {}) {
  const knockedOut = [], survivors = [];
  SCREEN_DETAIL.forEach(r => {
    const ko = knockOut(r, {minDebt, minNPL});
    if (ko) knockedOut.push({code: r.code, name: r.name, ko});
    else survivors.push({code: r.code, name: r.name, debt: householdDebt(r), npl: r.bankNPL, price: priceIndex(r), ability: abilityOf(r)});
  });
  const attr = logScale(survivors.map(s => s.debt * s.npl / 100 * s.price));
  survivors.forEach((s, i) => {
    s.attractiveness = attr[i];
    s.score = wA * attr[i] + (1 - wA) * s.ability / 8;
  });
  const ranked = [...survivors].sort((a, b) => b.score - a.score);
  ranked.forEach((s, i) => { s.rank = i + 1; });
  return {survivors, knockedOut, ranked};
}

// Fee pool for a stage-2 record, through the same formula as the main model (Exhibit 5).
export function stage2Pool(code, signal) {
  const s2 = BY_CODE[code].stage2;
  return computeCountry({book: s2.bookUSDbn * 1e9, stress: signal ?? s2.signal, price: s2.price, cost: [0, 0, 0]}, BASE).pool;
}

// Re-scores the top N on national consumer-credit data. Countries without a stage-2 record that reach
// the top N are reported in `excluded` and never reach the shortlist.
export function runScreen({minDebt = BASE_SCREEN.minDebt, minNPL = BASE_SCREEN.minNPL, wA = BASE_SCREEN.wA,
  topN = BASE_SCREEN.topN, signalOverrides = {}} = {}) {
  const stage1 = runStage1({minDebt, minNPL, wA});
  const top = stage1.ranked.slice(0, topN);
  const excluded = top.filter(s => !BY_CODE[s.code].stage2).map(s => s.code);
  const rows = top.filter(s => BY_CODE[s.code].stage2).map(s => {
    const signal = signalOverrides[s.code] ?? BY_CODE[s.code].stage2.signal;
    return {code: s.code, name: s.name, stage1Rank: s.rank, ability: s.ability, signal, feePoolUSDm: stage2Pool(s.code, signal)};
  });
  const attr = logScale(rows.map(r => r.feePoolUSDm));
  rows.forEach((r, i) => { r.score = wA * attr[i] + (1 - wA) * r.ability / 8; });
  rows.sort((a, b) => b.score - a.score);
  rows.forEach((r, i) => {
    r.rank = i + 1;
    r.result = i < SHORTLIST_SIZE ? 'Shortlisted' : i === SHORTLIST_SIZE ? 'Runner-up' : 'Out';
  });
  return {stage1, stage2: rows, excluded, shortlist: rows.slice(0, SHORTLIST_SIZE).map(r => r.code), runnerUp: rows[SHORTLIST_SIZE]?.code ?? null};
}

export function runStage2(params = {}) {
  return runScreen(params).stage2.map(({code, feePoolUSDm, score, rank, result}) => ({code, feePoolUSDm, score, rank, result}));
}

// Vary one stage-2 signal with all other settings at the base case. Null means
// that the market cannot enter within a 0–100% delinquency range.
export function thresholdToEnter(code, params = {}) {
  if (!BY_CODE[code]?.stage2) return null;
  const includes = signal => runScreen({...params, signalOverrides: {...params.signalOverrides, [code]: signal}}).shortlist.includes(code);
  if (!includes(1)) return null;
  let lo = 1e-12, hi = 1;
  if (includes(lo)) return 0;
  for (let i = 0; i < 55; i++) {
    const mid = (lo + hi) / 2;
    if (includes(mid)) hi = mid;
    else lo = mid;
  }
  return hi;
}

export const baseScreen = () => runScreen(BASE_SCREEN);

// Plain-English difference between two shortlists, e.g. "Ireland replaces Saudi Arabia".
export function describeChange(base, next) {
  const name = c => BY_CODE[c].name;
  const lost = base.filter(c => !next.includes(c)), gained = next.filter(c => !base.includes(c));
  if (!lost.length && !gained.length) return base.join() === next.join() ? 'Same shortlist as the base case.' : 'Same four markets, in a different order.';
  if (lost.length === 1 && gained.length === 1) return `${name(gained[0])} replaces ${name(lost[0])}.`;
  const parts = [];
  if (gained.length) parts.push(`${gained.map(name).join(', ')} ${gained.length > 1 ? 'come' : 'comes'} in`);
  if (lost.length) parts.push(`${lost.map(name).join(', ')} ${lost.length > 1 ? 'drop' : 'drops'} out`);
  return parts.join('; ') + '.';
}
