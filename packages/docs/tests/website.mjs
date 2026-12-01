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

  // The page's h1 is the topbar title rendered by the Shell, not a heading of the article body.
  const heading = (name) => page.getByRole('heading', { level: 1, name, exact: true });
  // The variant tabs of the entry page, and the source block that follows its "Source code" heading.
  const variantTabs = page.locator('[class*="website-page__variants"] [role="tab"]');
  const sourceBlock = () => page.locator('#source-code').locator('xpath=ancestor::div[contains(@class, "doc__heading-row")][1]/following-sibling::*[1]');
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

  await check('the Website Recipes gallery shows three cards, and Hero opens its page', async () => {
    await page.goto(`${root}/website/recipes`, { waitUntil: 'domcontentloaded' });
    const titles = page.locator('[class*="website-gallery__card-title"] a');
    await titles.first().waitFor({ timeout: 15000 });
    const count = await titles.count();
    if (count !== 3) {
      throw new Error(`${count} card(s)`);
    }
    await page.locator('[class*="website-gallery__card-title"] a', { hasText: 'Hero' }).click();
    await page.waitForURL('**/website/recipes/hero', { timeout: 10000 });
  });

  await check('the Website Components gallery shows one card (rich-text)', async () => {
    await page.goto(`${root}/website/components`, { waitUntil: 'domcontentloaded' });
    const titles = page.locator('[class*="website-gallery__card-title"] a');
    await titles.first().waitFor({ timeout: 15000 });
    const count = await titles.count();
    if (count !== 1) {
      throw new Error(`${count} card(s)`);
    }
  });

  await check('the gallery previews are inert: no focusable control in a card (recipes)', async () => {
    await page.goto(`${root}/website/recipes`, { waitUntil: 'domcontentloaded' });
    await page.locator('[class*="website-gallery__preview"]').first().waitFor({ timeout: 15000 });
    const frames = await page.locator('[class*="website-gallery__preview"]').evaluateAll((all) => all.map((el) => el.inert));
    // Each control of the previews is focused in turn: an inert one never becomes the active element.
    const focused = await page.locator('[class*="website-gallery__preview"] a, [class*="website-gallery__preview"] button, [class*="website-gallery__preview"] input')
      .evaluateAll((all) => all.filter((el) => { el.focus(); return document.activeElement === el; }).length);
    if (frames.some((inert) => !inert) || focused) {
      throw new Error(`inert ${frames.join(',')}, ${focused} control(s) take focus`);
    }
  });

  await check('the hero page has three variant tabs, Split selected, and its source', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    const names = await variantTabs.allTextContents();
    const selected = await variantTabs.evaluateAll((all) => all.map((tab) => tab.getAttribute('aria-selected')));
    if (names.map((n) => n.trim()).join() !== 'Split,Card,Search' || selected[0] !== 'true') {
      throw new Error(`tabs ${names.join(',')}, selected ${selected.join(',')}`);
    }
    await sourceBlock().locator('[role="tab"]').first().waitFor({ timeout: 15000 });
    const source = await sourceBlock().textContent();
    if (!source.includes('Split.module.scss')) {
      throw new Error('the source of Split is not shown');
    }
  });

  await check('selecting Search shows its search landmark and its source (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    await variantTabs.filter({ hasText: 'Search' }).click();
    await page.locator('article.doc').getByRole('search').first().waitFor({ timeout: 5000 });
    await page.waitForTimeout(300);
    const source = await sourceBlock().textContent();
    if (!source.includes('Search.module.scss') || source.includes('Split.module.scss')) {
      throw new Error('the source block still shows the Split variant');
    }
  });

  await check('the selected variant tab controls a tabpanel that holds the preview (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    const state = await variantTabs.evaluateAll((all) => {
      const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls') ?? '');
      const selected = all.find((tab) => tab.getAttribute('aria-selected') === 'true');
      const panel = selected && panelOf(selected);
      return {
        // Ark sets aria-controls on the selected tab only: every one that has it must resolve to a tabpanel.
        allControl: all.filter((tab) => tab.hasAttribute('aria-controls')).every((tab) => panelOf(tab)?.getAttribute('role') === 'tabpanel'),
        selectedControls: !!selected?.hasAttribute('aria-controls'),
        preview: !!panel?.querySelector('[class*="website-preview"]'),
        selectedPanel: panel?.getAttribute('role') ?? 'none',
      };
    });
    if (!state.allControl || !state.selectedControls || state.selectedPanel !== 'tabpanel' || !state.preview) {
      throw new Error(`tabs control a tabpanel: ${state.allControl}, selected tab controls: ${state.selectedControls}, selected panel ${state.selectedPanel}, preview in it: ${state.preview}`);
    }
  });

  await check('selecting Search puts its search landmark in the selected tabpanel (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    await variantTabs.filter({ hasText: 'Search' }).click();
    await page.locator('article.doc').getByRole('search').first().waitFor({ timeout: 5000 });
    const inPanel = await variantTabs.evaluateAll((all) => {
      const selected = all.find((tab) => tab.getAttribute('aria-selected') === 'true');
      const panel = selected && document.getElementById(selected.getAttribute('aria-controls') ?? '');
      return !!panel?.querySelector('[role="search"]');
    });
    if (!inPanel) {
      throw new Error('the search landmark is not in the selected tabpanel');
    }
  });

  await check('arrow keys move between the variant tabs and select them (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    await variantTabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(200);
    const selectedAfterRight = await variantTabs.filter({ hasText: 'Card' }).getAttribute('aria-selected');
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(200);
    const selectedAfterLeft = await variantTabs.first().getAttribute('aria-selected');
    if (selectedAfterRight !== 'true' || selectedAfterLeft !== 'true') {
      throw new Error(`Card selected after ArrowRight: ${selectedAfterRight}, Split after ArrowLeft: ${selectedAfterLeft}`);
    }
  });

  await check('submitting the Search form of the preview does not leave the docs (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    await variantTabs.filter({ hasText: 'Search' }).click();
    const search = page.locator('article.doc').getByRole('search').first();
    await search.waitFor({ timeout: 5000 });
    await search.locator('input').first().fill('example');
    await search.locator('button[type="submit"], button').first().click();
    await page.waitForTimeout(800);
    if (!page.url().endsWith('/website/recipes/hero')) {
      throw new Error(`navigated to ${page.url()}`);
    }
  });

  await check('a component page without variants shows no variant tab (rich-text)', async () => {
    await page.goto(`${root}/website/components/rich-text`, { waitUntil: 'domcontentloaded' });
    await heading('Rich Text').waitFor({ timeout: 15000 });
    await page.waitForTimeout(300);
    const tabs = await variantTabs.count();
    if (tabs) {
      throw new Error(`${tabs} variant tab(s)`);
    }
  });

  await check('the faq page lists Text under components used, linking to /components/text', async () => {
    await page.goto(`${root}/website/recipes/faq`, { waitUntil: 'domcontentloaded' });
    await heading('Faq').waitFor({ timeout: 15000 });
    const link = page.locator('ul[class*="recipe-page__components"] a[href$="/components/text"]');
    if (!await link.count()) {
      throw new Error('no link to /components/text');
    }
  });

  await check('the faq page shows its Dos & Don\'ts section with two lists', async () => {
    await page.goto(`${root}/website/recipes/faq`, { waitUntil: 'domcontentloaded' });
    await page.locator('#dos-don-ts').waitFor({ timeout: 15000 });
    const lists = await page.locator('#dos-don-ts').locator('xpath=ancestor::div[contains(@class, "doc__heading-row")][1]/following-sibling::*[1]//ul').count();
    if (lists !== 2) {
      throw new Error(`${lists} list(s)`);
    }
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
