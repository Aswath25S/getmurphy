// Each page renders in its own process so ES-module page state cannot leak.
import {readFile, writeFile, mkdir} from 'node:fs/promises';
import {dirname, resolve} from 'node:path';
import {JSDOM} from 'jsdom';

const [page, output] = process.argv.slice(2);
const dom = new JSDOM(await readFile(page, 'utf8'), {url: `http://localhost/${page}`, pretendToBeVisual: true});
const {window} = dom;
window.matchMedia = query => ({media: query, matches: false, addEventListener() {}, removeEventListener() {}});
window.IntersectionObserver = class {observe() {} disconnect() {}};
for (const key of ['document', 'NodeFilter', 'Node', 'location', 'history', 'matchMedia', 'IntersectionObserver']) {
  globalThis[key] = typeof window[key] === 'function' && ['matchMedia'].includes(key) ? window[key].bind(window) : window[key];
}
Object.defineProperty(globalThis, 'navigator', {value: window.navigator, configurable: true});
globalThis.innerWidth = 1280; globalThis.innerHeight = 900; globalThis.scrollX = 0; globalThis.scrollY = 0;
await import(new URL('../js/main.js', import.meta.url));
// Input properties are not serialized by the DOM; save the actual base values.
window.document.querySelectorAll('input').forEach(input => input.setAttribute('value', input.value));
window.document.documentElement.classList.remove('interactive');
window.document.documentElement.dataset.rendered = 'base';
await mkdir(dirname(resolve(output)), {recursive: true});
await writeFile(output, dom.serialize());
window.close();
