import assert from 'node:assert/strict';
import {readdir, readFile, stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {JSDOM} from 'jsdom';
import {baseScreen, thresholdToEnter} from '../js/screen.js';
import {C, BASE, ORDER} from '../js/data.js';
import {computeAll} from '../js/model.js';

const root = resolve('dist'), documents = new Map();
const paths = ['index.html'];
for (const dir of ['framework', 'countries']) paths.push(...(await readdir(`${root}/${dir}`)).filter(p => p.endsWith('.html')).map(p => `${dir}/${p}`));
for (const path of paths) {
  const dom = new JSDOM(await readFile(`${root}/${path}`, 'utf8'));
  documents.set(path, dom.window.document);
}
for (const [path, doc] of documents) {
  assert.equal(doc.querySelectorAll('h1').length, 1, path + ' has a static heading');
  assert.ok(doc.querySelector('#siteHeader a'), path + ' has static navigation');
  assert.ok(doc.querySelector('main').textContent.trim().length > 500, path + ' has substantive static content');
  const ids = [...doc.querySelectorAll('[id]')].map(el => el.id);
  assert.equal(ids.length, new Set(ids).size, path + ' has unique IDs');
  for (const el of doc.querySelectorAll('a[href],script[src],link[href]')) {
    const raw = el.getAttribute('href') ?? el.getAttribute('src');
    const url = new URL(raw, `http://site.test/${path}`);
    if (url.origin !== 'http://site.test') continue;
    let target = decodeURIComponent(url.pathname).slice(1) || 'index.html';
    if (target.endsWith('/')) target += 'index.html';
    if (url.hash) {
      assert.ok(documents.get(target)?.getElementById(decodeURIComponent(url.hash.slice(1))), `${path}: ${raw} has an anchor target`);
    } else {
      assert.ok((await stat(resolve(root, target))).isFile(), `${path}: ${raw} exists`);
    }
  }
}
assert.equal(documents.get('framework/screening.html').querySelectorAll('#s1Table tbody tr').length, 24);
const result = baseScreen();
for (const [path, id] of [['framework/screen.html', 'screenStage2'], ['framework/screening.html', 'fullScreenStage2']]) {
  const rows = [...documents.get(path).querySelectorAll(`#${id} tr`)];
  assert.equal(rows.length, result.stage2.length);
  result.stage2.forEach((r, i) => {
    assert.equal(rows[i].querySelector('th').textContent, r.name);
    assert.ok(rows[i].textContent.includes(`$${r.feePoolUSDm.toFixed(0)}M`));
    assert.ok(rows[i].textContent.includes(r.score.toFixed(2)));
  });
}
const summary = documents.get('framework/screen.html');
assert.equal(summary.querySelector('[data-k="threshold-IE"]').textContent, (thresholdToEnter('IE') * 100).toFixed(2) + '%');
const m = computeAll(BASE);
const slugs = {PL: 'poland', CO: 'colombia', AT: 'austria', SA: 'saudi-arabia'};
ORDER.forEach(code => {
  const doc = documents.get(`countries/${slugs[code]}.html`);
  assert.ok(doc.querySelector('h1').textContent.includes(C[code].name));
  assert.ok(doc.querySelector('.kpi').textContent.includes(`$${m[code].pool.toFixed(0)}M`));
});
for (const name of ['README.md', 'BUILD_SPEC.md', 'archive', 'tests', 'package.json']) {
  await assert.rejects(stat(resolve(root, name)), `${name} must not be published`);
}
console.log(`Verified ${paths.length} static pages, local links, citation anchors and shared screen/model results.`);
