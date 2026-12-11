// Brand themes: the Kimsufi theme is offered, applied in both schemes and kept from one visit to the next.
import { makeChecker } from './helpers.mjs';

const BRAND_KEY = 'ods-doc-brand';

// The color a token paints, read from a probe element so that the aliases are resolved.
const paintedColor = (page, token) => page.evaluate((name) => {
  const probe = document.createElement('span');
  probe.style.backgroundColor = `var(${name})`;
  document.body.append(probe);
  const color = getComputedStyle(probe).backgroundColor;
  probe.remove();
  return color;
}, token);

async function suite(browser, { base, version }) {
  const results = [];
  const check = makeChecker(results);
  const context = await browser.newContext({ colorScheme: 'light', viewport: { height: 900, width: 1440 } });
  const page = await context.newPage();
  const url = `${base}/v${version}/components/button`;

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('[data-testid="brand-select"]', { timeout: 20000 });

  await check('the brand select offers Kimsufi and applies it', async () => {
    await page.locator('[data-testid="brand-select"] [role="combobox"]').click();
    await page.getByRole('option', { name: 'Kimsufi' }).click();
    const stored = await page.evaluate((key) => localStorage.getItem(key), BRAND_KEY);
    if (stored !== 'kimsufi') {
      throw new Error(`stored brand = ${stored}`);
    }
    const color = await paintedColor(page, '--ods-semantic-color-surface-brand');
    if (color !== 'rgb(15, 113, 212)') {
      throw new Error(`surface-brand = ${color}`);
    }
  });

  await check('Kimsufi is restored after a reload', async () => {
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#ods-doc-theme', { state: 'attached', timeout: 20000 });
    const heading = await paintedColor(page, '--ods-semantic-color-content-heading');
    if (heading !== 'rgb(0, 24, 94)') {
      throw new Error(`content-heading = ${heading}`);
    }
  });

  await check('Kimsufi dark applies with the dark scheme', async () => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.waitForFunction(() => document.body.getAttribute('data-theme') === 'dark', { timeout: 10000 });
    const brand = await paintedColor(page, '--ods-semantic-color-surface-brand');
    const ink = await paintedColor(page, '--ods-semantic-color-content-brand');
    if (brand !== 'rgb(15, 113, 212)' || ink !== 'rgb(134, 187, 243)') {
      throw new Error(`surface-brand = ${brand}, content-brand = ${ink}`);
    }
  });

  await check('an unknown stored brand falls back to the default theme', async () => {
    await page.evaluate((key) => localStorage.setItem(key, 'no-such-brand'), BRAND_KEY);
    await page.emulateMedia({ colorScheme: 'light' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#ods-doc-theme', { state: 'attached', timeout: 20000 });
    const css = await page.evaluate(() => document.getElementById('ods-doc-theme')?.textContent ?? 'missing');
    if (css !== '') {
      throw new Error(`theme style holds ${css.length} characters`);
    }
  });

  await context.close();

  await check('a pre-rendered page paints a stored Kimsufi before the scripts run', async () => {
    const bootContext = await browser.newContext({ colorScheme: 'light' });
    await bootContext.addInitScript((key) => localStorage.setItem(key, 'kimsufi'), BRAND_KEY);
    const bootPage = await bootContext.newPage();
    try {
      // No script loads: what shows is the HTML and its boot script alone.
      await bootPage.route('**/assets/*.js', (route) => route.abort());
      await bootPage.goto(`${base}/v${version}/guides/get-started`, { waitUntil: 'load' });
      await bootPage.waitForFunction(() => document.getElementById('ods-doc-theme-boot')?.sheet, null, { timeout: 10000 });
      const heading = await paintedColor(bootPage, '--ods-semantic-color-content-heading');
      if (heading !== 'rgb(0, 24, 94)') {
        throw new Error(`content-heading = ${heading}`);
      }
    } finally {
      await bootContext.close();
    }
  });

  return results;
}

export { suite };
