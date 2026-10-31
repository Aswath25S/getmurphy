import {test, expect} from '@playwright/test';
import {readdirSync} from 'node:fs';
import {baseScreen, thresholdToEnter} from '../../js/screen.js';
const pages = ['/', ...['framework', 'countries'].flatMap(dir => readdirSync(dir).filter(p => p.endsWith('.html')).map(p => `/${dir}/${p}`))];

test.beforeEach(async ({page}) => {
  // Font services are optional: tests must also pass with the system-font fallback.
  await page.route('https://fonts.googleapis.com/**', route => route.abort());
  await page.route('https://fonts.gstatic.com/**', route => route.abort());
});

for (const path of pages) {
  test(`renders and fits mobile: ${path}`, async ({page}) => {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(path);
    await expect(page.locator('html')).toHaveClass(/interactive/);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('navigation', {name: 'Pages', exact: true})).toBeVisible();
    for (const width of [360, 400, 768, 1280, 1600]) {
      await page.setViewportSize({width, height: 900});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `page overflow at ${width}`).toBe(true);
    }
    expect(errors).toEqual([]);
  });
}

test('all pages retain their case content and navigation without JavaScript', async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled: false});
  const page = await context.newPage();
  await page.route('https://fonts.googleapis.com/**', route => route.abort());
  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('#siteHeader a').first()).toBeVisible();
    await expect(page.locator('.noscript-note')).toBeVisible();
    if (path.includes('/countries/') && !path.endsWith('index.html')) {
      await expect(page.locator('.kpi').first()).toContainText('$');
      await expect(page.locator('#cRisks .risk').first()).toBeVisible();
    }
  }
  await context.close();
});

test('financial scenario survives reload, exports CSV, copies link and resets', async ({page}) => {
  await page.goto('/framework/financials.html?fin.share=2.5&fin.fee=2');
  await expect(page.locator('#sShare')).toHaveValue('2.5');
  await expect(page.locator('#oFee')).toHaveText('2.0%');
  await page.locator('#sFee').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page).toHaveURL(/fin.fee=2.5/);
  await page.reload();
  await expect(page.locator('#sFee')).toHaveValue('2.5');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', {name: 'Download model CSV'}).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('murphy-financial-scenario.csv');
  await page.getByRole('button', {name: 'Copy scenario link'}).click();
  await expect(page.locator('[data-share-status]')).toContainText(/Scenario link copied|Copy this scenario link/);
  await page.getByRole('button', {name: 'Reset to base case'}).click();
  await expect(page.locator('#sFee')).toHaveValue('3');
  await expect(page).not.toHaveURL(/fin\./);
});

test('scorecard restores weights and handles zero weights', async ({page}) => {
  await page.goto('/framework/scorecard.html?score.market=0&score.competition=50&score.fit=0&score.finance=0&score.risk=0');
  await expect(page.locator('#rankNote')).toContainText('Saudi Arabia ranks first');
  await page.locator('#w-competition').focus();
  await page.keyboard.press('Home');
  await expect(page.locator('#rankNote')).toContainText('Set at least one weight');
  await page.getByRole('button', {name: 'Reset weights'}).click();
  await expect(page.locator('#rankNote')).toContainText('Poland ranks first');
  await expect(page).not.toHaveURL(/score\./);
});

test('screen scenario, sorting, drill-down, citations and reset work together', async ({page}) => {
  await page.goto('/framework/screening.html?screen.wA=80&screen.minNPL=0.5');
  await expect(page.locator('#scrShort')).toContainText('Colombia');
  await expect(page.locator('#scrShort')).toContainText('Saudi Arabia');
  await expect(page.locator('#sW')).toHaveValue('80');
  await expect(page.locator('#sNPL')).toHaveValue('0.5');
  await page.getByRole('button', {name: 'Country', exact: true}).click();
  await page.getByRole('button', {name: 'Austria', exact: true}).last().click();
  await expect(page.locator('#drill')).toBeVisible();
  await expect(page.locator('#drill')).toContainText('Austria');
  await page.keyboard.press('Escape');
  await expect(page.locator('#drill')).toBeHidden();
  const cite = page.locator('#s1Table a.cite').first();
  await cite.click();
  await expect(page.locator('#drill')).toBeHidden();
  await expect(page.locator(page.url().slice(page.url().lastIndexOf('#')))).toBeVisible();
  await page.getByRole('button', {name: 'Reset to base case'}).click();
  await expect(page.locator('#scrShort')).toContainText('Colombia');
  await expect(page.locator('#sW')).toHaveValue('50');
  await expect(page).not.toHaveURL(/screen\./);
});

test('chart details and plan phases work by keyboard and in print', async ({page}) => {
  await page.goto('/framework/financials.html');
  const row = page.locator('#cumChart details').first();
  await row.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(row.locator('.chart-detail')).toBeVisible();
  await page.goto('/framework/plan.html');
  await page.getByRole('tab').first().focus();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('tab').nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#ph-1')).toBeVisible();
  await page.setViewportSize({width: 360, height: 800});
  for (let i = 0; i < 4; i++) await expect(page.locator(`#ph-${i}`)).toBeVisible();
  await page.emulateMedia({media: 'print'});
  for (let i = 0; i < 4; i++) await expect(page.locator(`#ph-${i}`)).toBeVisible();
  await expect(page.locator('#siteHeader')).toBeHidden();
});

test('representative page screenshots', async ({page}, testInfo) => {
  for (const [name, path, width] of [
    ['overview-desktop', '/', 1280],
    ['financials-desktop', '/framework/financials.html', 1280],
    ['screening-mobile', '/framework/screening.html', 360],
  ]) {
    await page.setViewportSize({width, height: 900});
    await page.goto(path);
    await expect(page.locator('html')).toHaveClass(/interactive/);
    await page.screenshot({path: testInfo.outputPath(name + '.png'), fullPage: true, animations: 'disabled'});
  }
});

test('screen tables show all inputs and computed results in the correct tables', async ({page}) => {
  await page.goto('/framework/screening.html');
  await expect(page.locator('#s1Table tbody tr')).toHaveCount(24);
  await expect(page.locator('#fullScreenStage2 tr')).toHaveCount(9);
  await expect(page.locator('#s1Table tbody tr[data-code="IE"]')).toContainText('27.43%');
  // Expected values come from the model, so a data update can't leave a stale literal here.
  const austria = baseScreen().stage2.find(r => r.code === 'AT');
  await expect(page.locator('#fullScreenStage2 tr').nth(austria.rank - 1)).toContainText(`$${Math.round(austria.feePoolUSDm)}M`);
  await page.goto('/framework/screen.html');
  await expect(page.locator('.checks li').nth(1)).toContainText('3.0% input');
  await expect(page.locator('[data-k="threshold-AT"]')).toHaveText(`${(thresholdToEnter('AT') * 100).toFixed(2)}%`);
});

test('country financial tables reconcile every displayed amount', async ({page}) => {
  const toUnits = text => Math.round(Number(text.replace('−','-')) * 1000);
  for (const slug of ['poland','colombia','austria','saudi-arabia']) {
    await page.goto('/countries/' + slug + '.html');
    const rows = await page.locator('table tbody tr').allTextContents();
    expect(rows).toHaveLength(4);
    const matrix = await page.locator('table tbody tr').evaluateAll(trs => trs.map(tr => [...tr.querySelectorAll('td')].map(td => td.textContent)));
    const values = matrix.map(row => row.map(toUnits));
    values.forEach(row => expect(row[0]+row[1]+row[2]).toBe(row[3]));
    for(let y=0;y<4;y++) expect(values[1][y]+values[2][y]).toBe(values[3][y]);
  }
});
