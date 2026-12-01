// Website pages: the Website section of the sidebar (its Components and Recipes galleries and
// their pages), the routes of its entries, the ⌘K palette group, and the existing component and
// recipe lists that must not pick up a website page.
import { makeChecker } from './helpers.mjs';

async function suite(browser, { base, version }) {
  const results = [];
  const check = makeChecker(results);
  const root = `${base}/v${version}`;
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  // The page's own h1 (the topbar carries the same title, outside the article).
  const heading = (name) => page.locator('article.doc').getByRole('heading', { level: 1, name, exact: true });
  // A sidebar branch and its sub-sections: a branch's wrapper holds its control and its children.
  const branch = (name) => page.locator('.shell__sidebar [data-ods="tree-view-node-branch"]')
    .filter({ has: page.getByRole('treeitem', { name, exact: true }) });

  await check('a website recipe page shows its title (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await heading('Hero').waitFor({ timeout: 15000 });
  });

  await check('a website component page shows its title (rich-text)', async () => {
    await page.goto(`${root}/website/components/rich-text`, { waitUntil: 'domcontentloaded' });
    await heading('Rich Text').waitFor({ timeout: 15000 });
  });

  await check('an unknown website recipe shows the not found page', async () => {
    await page.goto(`${root}/website/recipes/nope`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { level: 1, name: 'Page not found' }).waitFor({ timeout: 15000 });
  });

  await check('the sidebar has a Website section with Components and Recipes, Recipes lists Faq, Hero, Text Media', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    const website = branch('Website');
    await website.getByRole('treeitem', { name: 'Recipes', exact: true }).waitFor({ timeout: 15000 });
    const subSections = await website.locator('[data-ods="tree-view-node-branch"]').evaluateAll((all) => all.length);
    const names = await website.locator('[data-ods="tree-view-node-branch"]')
      .filter({ has: page.getByRole('treeitem', { name: 'Recipes', exact: true }) }).locator('[role="treeitem"]').allTextContents();
    const expected = ['Recipes', 'Faq', 'Hero', 'Text Media'];
    const leaves = names.map((n) => n.trim()).filter((n) => n);
    if (subSections !== 2 || leaves.join() !== expected.join()) {
      throw new Error(`${subSections} sub-section(s); Recipes: ${leaves.join(', ') || 'none'}`);
    }
  });

  await check('clicking the Website Recipes sub-section opens its gallery', async () => {
    await page.goto(`${root}/website/components/rich-text`, { waitUntil: 'domcontentloaded' });
    await branch('Website').getByRole('treeitem', { name: 'Recipes', exact: true }).click();
    await page.waitForURL('**/website/recipes', { timeout: 10000 });
  });

  await check('clicking the Website Components sub-section opens its gallery', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await branch('Website').getByRole('treeitem', { name: 'Components', exact: true }).click();
    await page.waitForURL('**/website/components', { timeout: 10000 });
  });

  await check('the existing routes still render (chat, button)', async () => {
    await page.goto(`${root}/recipes/chat`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#source-code', { state: 'attached', timeout: 15000 });
    await page.goto(`${root}/components/button`, { waitUntil: 'domcontentloaded' });
    await page.getByRole('heading', { level: 1, name: 'Button', exact: true }).waitFor({ timeout: 15000 });
  });

  await check('the ⌘K palette lists Hero in a Website group, apart from Components and Recipes', async () => {
    await page.goto(`${root}/`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#main-content');
    await page.keyboard.press(process.platform === 'darwin' ? 'Meta+k' : 'Control+k');
    await page.waitForSelector('[data-ods="command-filter"]', { timeout: 5000 });
    await page.locator('[data-ods="command-filter"]').fill('hero');
    const website = page.getByRole('group', { name: 'Website' });
    await website.locator('[data-ods="command-option"]', { hasText: 'Hero' }).waitFor({ timeout: 5000 });
    const inComponents = await page.getByRole('group', { name: 'Components' }).locator('[data-ods="command-option"]', { hasText: 'Hero' }).count();
    const inRecipes = await page.getByRole('group', { name: 'Recipes' }).locator('[data-ods="command-option"]', { hasText: 'Hero' }).count();
    if (inComponents || inRecipes) {
      throw new Error(`Hero also listed in Components (${inComponents}) or Recipes (${inRecipes})`);
    }
    await page.keyboard.press('Escape');
  });

  await check('the Component Gallery lists no website page', async () => {
    await page.goto(`${root}/tools/component-gallery`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#root *', { timeout: 15000 });
    await page.waitForTimeout(400);
    const links = await page.locator('a[href*="/website/"]').count();
    if (links) {
      throw new Error(`${links} link(s) to a website page`);
    }
  });

  await check('the components used by a recipe list no website page (chat)', async () => {
    await page.goto(`${root}/recipes/chat`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#source-code', { state: 'attached', timeout: 15000 });
    const links = await page.locator('a[href*="/website/"]').count();
    if (links) {
      throw new Error(`${links} link(s) to a website page`);
    }
  });

  results.push(pageErrors.length === 0 ? 'OK  zero pageerror' : `KO  ${pageErrors.length} pageerror(s)`);
  await page.close();
  return results;
}

export { suite };
