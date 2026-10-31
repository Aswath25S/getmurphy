import {cp, mkdir, readdir, rm} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
process.chdir(root);
const dist = resolve(root, 'dist');
await rm(dist, {recursive: true, force: true});
await mkdir(dist);
for (const dir of ['css', 'js']) await cp(dir, `${dist}/${dir}`, {recursive: true});
const pages = ['index.html'];
for (const dir of ['framework', 'countries']) {
  pages.push(...(await readdir(dir)).filter(name => name.endsWith('.html')).sort().map(name => `${dir}/${name}`));
}
for (const page of pages) {
  const result = spawnSync(process.execPath, ['scripts/render-page.mjs', page, `${dist}/${page}`], {stdio: 'inherit'});
  if (result.status !== 0) throw new Error(`Could not render ${page}`);
}
console.log(`Built ${pages.length} complete static pages in dist/.`);
