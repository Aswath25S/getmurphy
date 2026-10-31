import {C, ORDER, GM, CURE, SCREEN_DETAIL} from './data.js';
import {computeAll} from './model.js';

const csvCell = value => '"' + String(value).replaceAll('"', '""') + '"';
export function financialCSV(params) {
  const results = computeAll(params);
  const rows = [
    ['Murphy market-entry case study — independent author model'],
    ['Success fee (%)', params.fee, 'Flow multiplier', params.K, 'Year-3 share (%)', params.share, 'Gross margin (%)', GM * 100, 'Collection rate (%)', CURE * 100],
    ['Country', 'Year', 'Annual fee pool (USD M)', 'Revenue (USD M)', 'Entry team cost (USD M)', 'Contribution (USD M)', 'Cumulative contribution (USD M)', 'Year-3 run-rate break-even share (%)', 'Year-3 average share for 3-year cumulative break-even (%)', 'Consumer book (USD bn)', 'Delinquency signal (%)', 'Price index', 'Book source', 'Signal source'],
  ];
  ORDER.forEach(code => {
    const r = results[code], input = C[code], source = SCREEN_DETAIL.find(r => r.code === code).stage2;
    [0, 1, 2].forEach(y => rows.push([C[code].name, y + 1, r.pool, r.rev[y], C[code].cost[y], r.con[y], r.con.slice(0, y + 1).reduce((a, b) => a + b, 0), r.be, r.be3, input.book / 1e9, input.stress * 100, input.price, source.bookSource, source.signalSource]));
  });
  return rows.map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

export function downloadFinancials(params) {
  const url = URL.createObjectURL(new Blob(['\uFEFF', financialCSV(params)], {type: 'text/csv;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url; link.download = 'murphy-financial-scenario.csv';
  document.body.append(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
