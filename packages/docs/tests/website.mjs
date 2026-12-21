// Website pages: the Website section of the sidebar (its Components and Recipes galleries and
// their pages), the routes of its entries, the ⌘K palette group, and the existing component and
// recipe lists that must not pick up a website page.
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { makeChecker, waitHydrated } from './helpers.mjs';

const SCREENS = fileURLToPath(new URL('./.screens/website/', import.meta.url));

// WCAG 2.x contrast ratio of two computed colours ("rgb(r, g, b)" or "rgb(r g b / a)").
const channels = (value) => value.match(/rgba?\(([^)]+)\)/)[1].split(/[\s,/]+/).filter(Boolean).map(Number);
const luminance = (value) => {
  const [r, g, b] = channels(value).slice(0, 3).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// The class of a CSS module of the website package, found in the page's stylesheets by its local name:
// `rich-text` gives `_rich-text_1xvp3_5`. Lets a check put real markup of an entry where an example has none.
const moduleClass = (name) => {
  const pattern = new RegExp(`\\.(_${name}_[a-z0-9]+_\\d+)(?![\\w-])`);
  const visit = (rules) => {
    for (const rule of rules) {
      const found = rule.selectorText?.match(pattern)?.[1] ?? (rule.cssRules ? visit(rule.cssRules) : null);
      if (found) {
        return found;
      }
    }
    return null;
  };
  for (const sheet of document.styleSheets) {
    const found = visit(sheet.cssRules);
    if (found) {
      return found;
    }
  }
  return null;
};

// The docs shell sets border-box on every element (shell.css), which the ODS normalize does not: a website page with
// the ODS styles alone keeps content-box. Drops that rule from the page; returns how many rules it dropped.
const dropGlobalBorderBox = () => {
  let dropped = 0;
  for (const sheet of document.styleSheets) {
    for (let index = sheet.cssRules.length - 1; index >= 0; index--) {
      const rule = sheet.cssRules[index];
      if (rule.selectorText?.trim().startsWith('*') && rule.style?.boxSizing === 'border-box') {
        sheet.deleteRule(index);
        dropped += 1;
      }
    }
  }
  return dropped;
};

// The title of the hero preview, its colour, and the background of the nearest ancestor that paints one.
const heroTitleAndSurfaces = () => {
  const title = document.querySelector('[class*="website-preview"] [class*="hero__title"]');
  if (!title) {
    return null;
  }
  const surfaces = [];
  for (let el = title; el && el !== document.body && !surfaces.length; el = el.parentElement) {
    const { backgroundColor } = getComputedStyle(el);
    if (backgroundColor !== 'rgba(0, 0, 0, 0)' && backgroundColor !== 'transparent') {
      surfaces.push(backgroundColor);
    }
  }
  return { color: getComputedStyle(title).color, surfaces };
};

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
        // The ODS Tabs set aria-controls on the selected tab only, so the check is on that tab.
        selectedControls: !!selected?.hasAttribute('aria-controls'),
        preview: !!panel?.querySelector('[class*="website-preview"]'),
        selectedPanel: panel?.getAttribute('role') ?? 'none',
      };
    });
    if (!state.selectedControls || state.selectedPanel !== 'tabpanel' || !state.preview) {
      throw new Error(`the selected tab controls: ${state.selectedControls}, selected panel ${state.selectedPanel}, preview in it: ${state.preview}`);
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
    // The gallery is a lazy tool route: the pre-rendered shell has no card until its chunk renders the toolbar,
    // then the cards, in the frame of the previews.
    await page.getByRole('combobox', { name: 'Filter by category' }).waitFor({ timeout: 15000 });
    const frame = page.frameLocator('iframe').first();
    await frame.locator('li').first().waitFor({ timeout: 15000 });
    const componentLinks = await frame.locator('a[href*="/components/"]').count();
    const links = await page.locator('#main-content a[href*="/website/"]').count() + await frame.locator('a[href*="/website/"]').count();
    if (!componentLinks || links) {
      throw new Error(`${componentLinks} link(s) to a component page, ${links} link(s) to a website page`);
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

  await check('a click on a link of the preview does not leave the page (hero)', async () => {
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await waitHydrated(page);
    const before = page.url();
    const link = page.locator('[class*="website-preview"] a[href]').first();
    const href = await link.getAttribute('href');
    await link.click();
    await page.waitForTimeout(500);
    if (page.url() !== before) {
      throw new Error(`the click on ${href} navigated to ${page.url()}`);
    }
  });

  await check('the submit button of the search hero sits on the input, not on its label', async () => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await variantTabs.first().waitFor({ timeout: 15000 });
    await variantTabs.filter({ hasText: 'Search' }).click();
    const search = page.locator('article.doc').getByRole('search').first();
    await search.waitFor({ timeout: 5000 });
    const boxes = await search.evaluate((form) => {
      const box = (element) => element.getBoundingClientRect();
      // The box of the ODS Input is its wrapper, around the field.
      const input = form.querySelector('input');
      return { button: box(form.querySelector('button[type="submit"]')), input: box(input.parentElement), label: box(form.querySelector('label')) };
    });
    await page.setViewportSize({ width: 1280, height: 720 });
    // The field is the label above the input: the button ends where the input does, not halfway down the label.
    if (Math.abs(boxes.button.bottom - boxes.input.bottom) > 1) {
      throw new Error(`button ${Math.round(boxes.button.top)}-${Math.round(boxes.button.bottom)}, input ${Math.round(boxes.input.top)}-${Math.round(boxes.input.bottom)}, label ${Math.round(boxes.label.top)}-${Math.round(boxes.label.bottom)}`);
    }
  });

  // Brand and colour scheme, set the way the docs' controls store them (localStorage), then each recipe
  // page: no page error, a screenshot of its preview, and the hero title readable on every variant's surface.
  const THEMES = [['blue-jeans', 'light'], ['blue-jeans', 'dark'], ['default', 'light'], ['default', 'dark'], ['white-label', 'light'], ['white-label', 'dark']];
  const RECIPES = ['hero', 'faq', 'text-media'];
  const slug = (name) => name.trim().toLowerCase().replace(/\s+/g, '-');
  mkdirSync(SCREENS, { recursive: true });
  // A taller viewport than the default one, so that a tall hero is captured whole.
  await page.setViewportSize({ width: 1280, height: 1000 });
  for (const [brand, mode] of THEMES) {
    await check(`the recipe pages render in ${brand} ${mode}: no page error, the hero title keeps 4.5:1 on each variant`, async () => {
      await page.goto(`${root}/`, { waitUntil: 'domcontentloaded' });
      await page.evaluate(([b, m]) => {
        localStorage.setItem('ods-doc-brand', b);
        localStorage.setItem('ods-doc-theme', JSON.stringify(m));
      }, [brand, mode]);
      const errorsBefore = pageErrors.length;
      const problems = [];
      for (const recipe of RECIPES) {
        await page.goto(`${root}/website/recipes/${recipe}`, { waitUntil: 'domcontentloaded' });
        await page.waitForFunction((dark) => document.body.hasAttribute('data-theme') === dark, mode === 'dark', { timeout: 15000 });
        const preview = page.locator('[class*="website-preview"]').first();
        await preview.waitFor({ timeout: 15000 });
        await page.waitForTimeout(300);
        if (recipe === 'hero') {
          for (const name of ['Split', 'Card', 'Search']) {
            if (name !== 'Split') {
              await variantTabs.filter({ hasText: name }).click();
              await page.waitForTimeout(200);
            }
            const { color, surfaces } = await page.evaluate(heroTitleAndSurfaces);
            const ratios = surfaces.map((surface) => contrast(color, surface));
            if (!ratios.length || ratios.some((ratio) => ratio < 4.5)) {
              problems.push(`${name}: ${ratios.map((ratio) => ratio.toFixed(2)).join(', ') || 'no surface'}`);
            }
          }
        }
        // Every variant of the recipe, in tab order.
        const names = (await variantTabs.count()) ? await variantTabs.allInnerTexts() : ['default'];
        for (const [index, name] of names.entries()) {
          if (await variantTabs.count()) {
            await variantTabs.nth(index).click();
            await page.waitForTimeout(300);
          }
          await preview.screenshot({ path: `${SCREENS}${recipe}-${slug(name)}-${brand}-${mode}.png` });
        }
        if (recipe === 'hero') {
          // The first call to action, reached with the keyboard: its focus ring on the brand surface.
          await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
          await page.waitForFunction((dark) => document.body.hasAttribute('data-theme') === dark, mode === 'dark', { timeout: 15000 });
          await preview.waitFor({ timeout: 15000 });
          const action = page.locator('[class*="website-preview"] a').first();
          for (let press = 0; press < 120 && !(await action.evaluate((element) => element === document.activeElement)); press++) {
            await page.keyboard.press('Tab');
          }
          if (!(await action.evaluate((element) => element === document.activeElement))) {
            problems.push('the keyboard does not reach the first call to action');
          }
          await page.waitForTimeout(200);
          // The focused label keeps 4.5:1 on its fill, in every theme.
          const focused = await action.evaluate((element) => ({ background: getComputedStyle(element).backgroundColor, color: getComputedStyle(element).color }));
          const focusedRatio = contrast(focused.color, focused.background);
          if (focusedRatio < 4.5) {
            problems.push(`${brand} ${mode}: the focused call to action reads ${focusedRatio.toFixed(2)}:1`);
          }
          await preview.screenshot({ path: `${SCREENS}hero-focused-action-${brand}-${mode}.png` });
        }
      }
      // The RichText page: its only example, with a link that wraps in the running text.
      await page.goto(`${root}/website/components/rich-text`, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction((dark) => document.body.hasAttribute('data-theme') === dark, mode === 'dark', { timeout: 15000 });
      const richPreview = page.locator('[class*="website-preview"]').first();
      await richPreview.waitFor({ timeout: 15000 });
      await page.waitForTimeout(300);
      await richPreview.screenshot({ path: `${SCREENS}rich-text-${brand}-${mode}.png` });
      if (pageErrors.length !== errorsBefore) {
        problems.push(`${pageErrors.length - errorsBefore} pageerror(s)`);
      }
      if (problems.length) {
        throw new Error(problems.join('; '));
      }
    });
  }
  // What the README of the hero puts in its slots: an ODS Breadcrumb, and a RichText as the description. The examples
  // have neither, so the check puts the real markup in the split band: the classes of the breadcrumb slot, of the ODS
  // Breadcrumb, of the RichText and of the ODS Badge from the stylesheets, and an ODS Link cloned from the docs' own
  // Markdown link. A Badge, which paints its own surface, sits in an item of the breadcrumb and in a paragraph of the
  // RichText: it keeps the colours it has outside.
  const fillHeroSlots = ([breadcrumbSlot, breadcrumbList, breadcrumbItem, richText, badge, badgeCritical]) => {
    const preview = document.querySelector('[class*="website-preview"]');
    const markdownLink = document.querySelector('[data-testid="view-as-markdown"]');
    if (!preview || !markdownLink || !breadcrumbSlot || !breadcrumbList || !breadcrumbItem || !richText || !badge || !badgeCritical) {
      return null;
    }
    // The markup of an ODS Badge of the critical status, in the default medium emphasis.
    const badgeMarkup = `<span class="${badge} ${badgeCritical}" data-ods="badge">-20%</span>`;
    const crumb = markdownLink.cloneNode(false);
    crumb.removeAttribute('data-testid');
    crumb.removeAttribute('target');
    crumb.setAttribute('href', '#crumb');
    crumb.textContent = 'Home';
    const slot = document.createElement('div');
    slot.className = breadcrumbSlot;
    // The markup of an ODS Breadcrumb: a link to the home page, then the current page with a badge.
    slot.innerHTML = `<nav aria-label="Breadcrumb" data-ods="breadcrumb"><ol class="${breadcrumbList}"><li class="${breadcrumbItem}" data-ods="breadcrumb-item"></li><li class="${breadcrumbItem}" data-ods="breadcrumb-item"><span aria-current="page" data-ods="breadcrumb-link">Offers</span> ${badgeMarkup}</li></ol></nav>`;
    slot.querySelector('li').append(crumb);
    preview.querySelector('[class*="hero__content"]').prepend(slot);
    preview.querySelector('[class*="hero__description"]').innerHTML = `<div class="${richText}" data-website="rich-text"><p>A description from the CMS, with <a href="#rich">a link</a>. Offer ${badgeMarkup}</p></div>`;
    // The same badge outside the hero, on the page: the colours it has of its own.
    const outside = Object.assign(document.createElement('p'), { innerHTML: badgeMarkup });
    preview.parentElement.append(outside);

    const description = preview.querySelector('[class*="hero__description"]');
    let surface = 'rgba(0, 0, 0, 0)';
    for (let el = description; el && surface === 'rgba(0, 0, 0, 0)'; el = el.parentElement) {
      surface = getComputedStyle(el).backgroundColor;
    }
    // A focus as from the keyboard, so that the focus ring shows: the check fails when it does not, rather than skip it.
    const read = (element) => {
      element.focus({ focusVisible: true });
      const style = getComputedStyle(element);
      return {
        color: style.color,
        focusVisible: element.matches(':focus-visible'),
        outline: { color: style.outlineColor, style: style.outlineStyle, width: style.outlineWidth },
      };
    };
    const badgeColours = (element) => ({ background: getComputedStyle(element).backgroundColor, color: getComputedStyle(element).color });
    const slots = {
      badgeOutside: badgeColours(outside.firstElementChild),
      badges: {
        breadcrumb: badgeColours(slot.querySelector('[data-ods="badge"]')),
        richText: badgeColours(description.querySelector('[data-ods="badge"]')),
      },
      crumb: read(crumb),
      currentCrumb: { color: getComputedStyle(slot.querySelector('[aria-current="page"]')).color },
      richLink: read(description.querySelector('a')),
      richText: { color: getComputedStyle(description.querySelector('p')).color },
      surface,
    };
    outside.remove();
    return slots;
  };

  await check('the breadcrumb and a RichText description of the split hero read on the brand band and an ODS Badge in either keeps its colours, in every theme', async () => {
    const problems = [];
    // The hero page does not load the stylesheet of the ODS Breadcrumb: the check takes it from the Breadcrumb page.
    await page.goto(`${root}/components/breadcrumb`, { waitUntil: 'domcontentloaded' });
    await waitHydrated(page);
    const breadcrumbSheet = await page.evaluate(() => [...document.styleSheets].find((sheet) => [...sheet.cssRules].some((rule) => rule.cssText.includes('_breadcrumb-item_')))?.href);
    if (!breadcrumbSheet) {
      throw new Error('no stylesheet of the ODS Breadcrumb on its page');
    }
    for (const [brand, mode] of THEMES) {
      await page.goto(`${root}/`, { waitUntil: 'domcontentloaded' });
      await page.evaluate(([b, m]) => {
        localStorage.setItem('ods-doc-brand', b);
        localStorage.setItem('ods-doc-theme', JSON.stringify(m));
      }, [brand, mode]);
      await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction((dark) => document.body.hasAttribute('data-theme') === dark, mode === 'dark', { timeout: 15000 });
      await page.locator('[class*="website-preview"] [class*="hero__description"]').waitFor({ timeout: 15000 });
      await waitHydrated(page);
      await page.evaluate((href) => new Promise((resolve, reject) => {
        document.head.append(Object.assign(document.createElement('link'), { href, onerror: reject, onload: resolve, rel: 'stylesheet' }));
      }), breadcrumbSheet);
      const classes = await Promise.all(['hero__breadcrumb', 'breadcrumb__list', 'breadcrumb-item', 'rich-text', 'badge', 'badge--critical'].map((name) => page.evaluate(moduleClass, name)));
      const slots = await page.evaluate(fillHeroSlots, classes);
      if (!slots) {
        problems.push(`${brand} ${mode}: the slots could not be filled (classes ${classes.join(', ')})`);
        continue;
      }
      for (const [name, { color }] of Object.entries({ crumb: slots.crumb, currentCrumb: slots.currentCrumb, richLink: slots.richLink, richText: slots.richText })) {
        const ratio = contrast(color, slots.surface);
        if (ratio < 4.5) {
          problems.push(`${brand} ${mode} ${name} ${ratio.toFixed(2)}:1`);
        }
      }
      // A focus ring is a graphical object: 3:1 against the band. The links of the slots must show it: an outline of
      // no style or no width matches :focus-visible too.
      for (const [name, { focusVisible, outline }] of Object.entries({ crumb: slots.crumb, richLink: slots.richLink })) {
        if (!focusVisible) {
          problems.push(`${brand} ${mode} ${name}: no focus ring to check, the link does not match :focus-visible`);
        } else if (['none', 'hidden'].includes(outline.style) || !(parseFloat(outline.width) > 0)) {
          problems.push(`${brand} ${mode} ${name}: no focus ring drawn, outline ${outline.style} ${outline.width}`);
        } else if (contrast(outline.color, slots.surface) < 3) {
          problems.push(`${brand} ${mode} ${name} focus ring ${contrast(outline.color, slots.surface).toFixed(2)}:1`);
        }
      }
      for (const [name, { background, color }] of Object.entries(slots.badges)) {
        if (color !== slots.badgeOutside.color || background !== slots.badgeOutside.background) {
          problems.push(`${brand} ${mode} badge in the ${name}: ${color} on ${background}, ${contrast(color, background).toFixed(2)}:1, not its own ${slots.badgeOutside.color} on ${slots.badgeOutside.background}`);
        }
      }
      await page.locator('[class*="website-preview"]').first().screenshot({ path: `${SCREENS}hero-slots-${brand}-${mode}.png` });
    }
    if (problems.length) {
      throw new Error(problems.join('; '));
    }
  });

  await check('every variant and the RichText page render at 360px in the default theme, captured for review', async () => {
    await page.goto(`${root}/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('ods-doc-brand', 'default');
      localStorage.setItem('ods-doc-theme', JSON.stringify('light'));
    });
    // Taller than a phone, so that the docs chrome at the bottom of the viewport does not cover a capture.
    await page.setViewportSize({ width: 360, height: 1200 });
    for (const path of ['/website/recipes/hero', '/website/recipes/faq', '/website/recipes/text-media', '/website/components/rich-text']) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      const preview = page.locator('[class*="website-preview"]').first();
      await preview.waitFor({ timeout: 15000 });
      const names = (await variantTabs.count()) ? await variantTabs.allInnerTexts() : ['default'];
      for (const [index, name] of names.entries()) {
        if (await variantTabs.count()) {
          await variantTabs.nth(index).click();
          await page.waitForTimeout(300);
        }
        await preview.screenshot({ path: `${SCREENS}${path.split('/').pop()}-${slug(name)}-360.png` });
      }
    }
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  await page.setViewportSize({ width: 1280, height: 720 });

  await check('no website page or variant scrolls sideways at 360px', async () => {
    await page.setViewportSize({ width: 360, height: 800 });
    const overflow = [];
    for (const path of ['/website/components', '/website/recipes', '/website/components/rich-text', '/website/recipes/faq', '/website/recipes/hero', '/website/recipes/text-media']) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-"]').first().waitFor({ timeout: 15000 });
      const states = Math.max(1, await variantTabs.count());
      for (let i = 0; i < states; i++) {
        if (await variantTabs.count()) {
          await variantTabs.nth(i).click();
          await page.waitForTimeout(200);
        }
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth);
        if (!fits) {
          overflow.push(`${path} (variant ${i + 1})`);
        }
      }
    }
    await page.setViewportSize({ width: 1280, height: 720 });
    if (overflow.length) {
      throw new Error(`scrolls sideways: ${overflow.join(', ')}`);
    }
  });

  await check('no website section is wider than its container at 375px on a page that keeps content-box, and its content starts on the same edge in both box models at 1400px', async () => {
    // A block that pairs `width: 100%` with an inline padding is wider than its container in the content-box model.
    await page.setViewportSize({ width: 375, height: 800 });
    const overflow = [];
    for (const path of ['/website/components/rich-text', '/website/recipes/faq', '/website/recipes/hero', '/website/recipes/text-media']) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-preview"]').first().waitFor({ timeout: 15000 });
      if (!await page.evaluate(dropGlobalBorderBox)) {
        throw new Error('the global border-box rule of the docs shell was not found');
      }
      const aside = await page.evaluate(moduleClass, 'framed__aside');
      const states = Math.max(1, await variantTabs.count());
      for (let i = 0; i < states; i++) {
        if (await variantTabs.count()) {
          await variantTabs.nth(i).click();
          await page.waitForTimeout(200);
        }
        const wider = await page.evaluate((asideClass) => {
          const preview = document.querySelector('[class*="website-preview"]');
          // The framed FAQ example has no aside: the check adds one, below the questions as on a phone.
          const layout = preview.querySelector('[class*="framed__layout"]');
          if (layout && asideClass && !layout.querySelector('aside')) {
            layout.append(Object.assign(document.createElement('aside'), { className: asideClass, textContent: 'Need help? Contact the support.' }));
          }
          const boxes = [...preview.querySelectorAll('section, aside')]
            .filter((element) => element.getBoundingClientRect().width > element.parentElement.clientWidth + 0.5)
            .map((element) => `${element.tagName.toLowerCase()} ${Math.round(element.getBoundingClientRect().width)}px in ${element.parentElement.clientWidth}px`);
          return preview.scrollWidth > preview.clientWidth ? [...boxes, `the preview scrolls ${preview.scrollWidth - preview.clientWidth}px`] : boxes;
        }, aside);
        if (wider.length) {
          overflow.push(`${path} (variant ${i + 1}): ${wider.join(', ')}`);
        }
      }
    }
    // The content of a website section starts on the same edge in either box model. A centred container keeps
    // content-box, so that its max-width is the width of its content in both: it binds from the widescreen
    // breakpoint, on a preview as wide as the viewport, where the content of a full-width box starts on the same edge.
    await page.setViewportSize({ width: 1400, height: 800 });
    const contentEdges = () => {
      // The preview covers the viewport while it is measured, then gets its own style back.
      const preview = document.querySelector('[class*="website-preview"]');
      const own = preview.getAttribute('style');
      Object.assign(preview.style, { height: '100vh', insetBlockStart: '0', insetInlineStart: '0', overflow: 'auto', position: 'fixed', width: '100vw', zIndex: '1000' });
      const { left } = preview.getBoundingClientRect();
      const found = [...preview.querySelectorAll('section')].map((section) => {
        const style = getComputedStyle(section);
        return section.getBoundingClientRect().left - left + parseFloat(style.borderInlineStartWidth) + parseFloat(style.paddingInlineStart);
      });
      if (own === null) {
        preview.removeAttribute('style');
      } else {
        preview.setAttribute('style', own);
      }
      return found;
    };
    // The RichText page has no section: it is a component, laid out by the section that holds it.
    for (const path of ['/website/recipes/faq', '/website/recipes/hero', '/website/recipes/text-media']) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-preview"]').first().waitFor({ timeout: 15000 });
      const states = Math.max(1, await variantTabs.count());
      const edges = { 'border-box': [], 'content-box': [] };
      for (const model of ['border-box', 'content-box']) {
        if (model === 'content-box' && !await page.evaluate(dropGlobalBorderBox)) {
          throw new Error('the global border-box rule of the docs shell was not found');
        }
        for (let i = 0; i < states; i++) {
          if (await variantTabs.count()) {
            await variantTabs.nth(i).click();
            await page.waitForTimeout(200);
          }
          edges[model].push(await page.evaluate(contentEdges));
        }
      }
      for (let i = 0; i < states; i++) {
        const [borderBox, contentBox] = [edges['border-box'][i], edges['content-box'][i]];
        if (!borderBox.length || borderBox.some((edge, index) => Math.abs(edge - contentBox[index]) > 0.5)) {
          overflow.push(`${path} (variant ${i + 1}) at 1400px: the content starts at ${borderBox.map(Math.round).join(', ') || 'no section'}px in border-box, ${contentBox.map(Math.round).join(', ')}px in content-box`);
        }
      }
    }
    await page.setViewportSize({ width: 1280, height: 720 });
    if (overflow.length) {
      throw new Error(overflow.join('; '));
    }
  });

  await check('no unbroken 60-character word makes a website entry scroll sideways at 360px', async () => {
    // A long URL or domain in a title, a paragraph, a question or an answer must wrap, not widen the page.
    const LONG_WORD = 'x'.repeat(60);
    await page.setViewportSize({ width: 360, height: 800 });
    const overflow = [];
    for (const path of ['/website/components/rich-text', '/website/recipes/faq', '/website/recipes/hero', '/website/recipes/text-media']) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-preview"]').first().waitFor({ timeout: 15000 });
      const states = Math.max(1, await variantTabs.count());
      for (let i = 0; i < states; i++) {
        if (await variantTabs.count()) {
          await variantTabs.nth(i).click();
          await page.waitForTimeout(200);
        }
        // Every text node of the preview's headings, paragraphs and question summaries becomes the long word.
        await page.evaluate((word) => {
          const preview = document.querySelector('[class*="website-preview"]');
          for (const element of preview.querySelectorAll('h1, h2, h3, h4, h5, h6, p, summary')) {
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (node.textContent.trim()) {
                node.textContent = word;
              }
            }
          }
        }, LONG_WORD);
        // The docs shell clips the page, so the page's own scrollWidth stays at the viewport width while the
        // content overflows: the preview box must hold its content, and the page must not scroll sideways.
        const fits = await page.evaluate(() => {
          const preview = document.querySelector('[class*="website-preview"]');
          return preview.scrollWidth <= preview.clientWidth + 1 && document.documentElement.scrollWidth <= window.innerWidth;
        });
        if (!fits) {
          overflow.push(`${path} (variant ${i + 1})`);
        }
      }
    }
    await page.setViewportSize({ width: 1280, height: 720 });
    if (overflow.length) {
      throw new Error(`overflows its preview with a long word: ${overflow.join(', ')}`);
    }
  });

  await check('the split layouts put the media beside the text from tablet width, and the media shows', async () => {
    // The layout follows the viewport: the media sits beside the text at 1280px, first at 360px.
    const measure = async (path, mediaSelector, textSelector) => page.evaluate(([m, t]) => {
      const media = document.querySelector(`[class*="${m}"] img`)?.getBoundingClientRect();
      const text = document.querySelector(`[class*="${t}"]`)?.getBoundingClientRect();
      return media && text ? { mediaHeight: media.height, mediaLeft: media.left, mediaTop: media.top, textLeft: text.left, textRight: text.right, textTop: text.top } : null;
    }, [mediaSelector, textSelector]);
    const problems = [];
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const [path, mediaSelector, textSelector] of [['/website/recipes/hero', 'hero__media', 'hero__content'], ['/website/recipes/text-media', 'text-media__media', 'text-media__text']]) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-preview"]').first().waitFor({ timeout: 15000 });
      await page.waitForTimeout(300);
      const wide = await measure(path, mediaSelector, textSelector);
      if (path.endsWith('hero') && (!wide || wide.mediaLeft < wide.textRight - 1)) {
        problems.push(`${path} at 1280px: media not beside the text`);
      }
      if (path.endsWith('text-media') && (!wide || wide.mediaHeight <= 0 || wide.mediaLeft < wide.textRight - 1)) {
        problems.push(`${path} at 1280px: media ${wide?.mediaHeight ?? 'missing'}px high, not beside the text`);
      }
    }
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    await page.locator('[class*="website-preview"]').first().waitFor({ timeout: 15000 });
    await page.waitForTimeout(300);
    const narrow = await measure('/website/recipes/hero', 'hero__media', 'hero__content');
    if (!narrow || narrow.mediaTop > narrow.textTop) {
      problems.push('/website/recipes/hero at 360px: the media does not come first');
    }
    await page.setViewportSize({ width: 1280, height: 720 });
    if (problems.length) {
      throw new Error(problems.join('; '));
    }
  });

  await check('a heading of a RichText keeps its distance from the text around it', async () => {
    await page.goto(`${root}/website/components/rich-text`, { waitUntil: 'domcontentloaded' });
    const richText = page.locator('[class*="website-preview"] [class*="rich-text"]').first();
    await richText.waitFor({ timeout: 15000 });
    await waitHydrated(page);
    const gaps = await richText.evaluate((element) => {
      element.innerHTML = '<p>Our plans.</p><h3>Pricing</h3><p>The price of each plan.</p>';
      const [intro, heading, body] = [...element.children].map((child) => child.getBoundingClientRect());
      return { above: heading.top - intro.bottom, below: body.top - heading.bottom };
    });
    if (gaps.above < 1 || gaps.below < 1) {
      throw new Error(`${gaps.above}px above the heading, ${gaps.below}px below it`);
    }
  });

  await check('a link in a FAQ answer is a link of running text, readable on the dark page', async () => {
    await page.goto(`${root}/`, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => {
      localStorage.setItem('ods-doc-brand', 'default');
      localStorage.setItem('ods-doc-theme', JSON.stringify('dark'));
    });
    await page.goto(`${root}/website/recipes/faq`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.body.hasAttribute('data-theme'), null, { timeout: 15000 });
    await page.locator('[class*="website-preview"] details').first().waitFor({ timeout: 15000 });
    await waitHydrated(page);
    const link = await page.evaluate(() => {
      const details = document.querySelector('[class*="website-preview"] details');
      details.open = true;
      const answer = details.querySelector('[class*="faq-items__answer"]');
      answer.innerHTML = 'See <a href="#guide">the guide</a> to get started.';
      let surface = 'rgba(0, 0, 0, 0)';
      for (let element = answer; element && surface === 'rgba(0, 0, 0, 0)'; element = element.parentElement) {
        surface = getComputedStyle(element).backgroundColor;
      }
      const style = getComputedStyle(answer.querySelector('a'));
      return { color: style.color, decoration: style.textDecorationLine, surface, weight: style.fontWeight };
    });
    await page.evaluate(() => localStorage.setItem('ods-doc-theme', JSON.stringify('light')));
    const ratio = contrast(link.color, link.surface);
    // The link of running text: the ODS link colour and weight, underlined by its text decoration.
    if (ratio < 4.5 || !link.decoration.includes('underline') || Number(link.weight) < 600) {
      throw new Error(`${link.color} on ${link.surface} (${ratio.toFixed(2)}:1), ${link.decoration}, weight ${link.weight}`);
    }
  });

  await check('every website entry page has exactly one h1, in every variant', async () => {
    // The page title of the shell is the one h1: the examples of the preview take a lower heading level.
    const counts = [];
    for (const path of ['/website/components/rich-text', '/website/recipes/faq', '/website/recipes/hero', '/website/recipes/text-media']) {
      await page.goto(`${root}${path}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-preview"]').first().waitFor({ timeout: 15000 });
      const states = Math.max(1, await variantTabs.count());
      for (let i = 0; i < states; i++) {
        if (await variantTabs.count()) {
          await variantTabs.nth(i).click();
          await page.waitForTimeout(200);
        }
        const h1 = await page.locator('h1').count();
        if (h1 !== 1) {
          counts.push(`${path} (variant ${i + 1}): ${h1}`);
        }
      }
    }
    if (counts.length) {
      throw new Error(`h1 count is not 1: ${counts.join(', ')}`);
    }
  });

  await check('the built site serves the website recipes llms document, and the Markdown link of Hero points to it', async () => {
    const res = await page.request.get(`${root}/llms/website-recipes.txt`);
    const body = res.ok() ? await res.text() : '';
    if (!body.includes('## Hero') || !/^- search: /m.test(body)) {
      throw new Error(`status ${res.status()}, ${body.length} characters, no Hero search line`);
    }
    await page.goto(`${root}/website/recipes/hero`, { waitUntil: 'domcontentloaded' });
    const href = await page.locator('[data-testid="view-as-markdown"]').getAttribute('href');
    if (!href?.endsWith('/llms/website-recipes.txt')) {
      throw new Error(`Markdown link is ${href}`);
    }
  });

  await check('each Website gallery has a Markdown link to the llms document of its group', async () => {
    const hrefs = [];
    for (const group of ['components', 'recipes']) {
      await page.goto(`${root}/website/${group}`, { waitUntil: 'domcontentloaded' });
      await page.locator('[class*="website-gallery__card-title"] a').first().waitFor({ timeout: 15000 });
      const link = page.locator('[data-testid="view-as-markdown"]');
      const href = await link.count() ? await link.getAttribute('href') : null;
      if (!href?.endsWith(`/llms/website-${group}.txt`)) {
        hrefs.push(`${group}: ${href}`);
      }
    }
    if (hrefs.length) {
      throw new Error(`Markdown link ${hrefs.join(', ')}`);
    }
  });

  await check('the llms index has no website entry (packages/mcp copies it), and the website llms documents are still served', async () => {
    // packages/mcp/scripts/copy-content.mjs copies this whole index into the published bundle.
    const res = await page.request.get(`${root}/llms/llms-index.json`);
    const index = res.ok() ? await res.text() : '';
    const served = await Promise.all(['website-components.txt', 'website-recipes.txt'].map((file) => page.request.get(`${root}/llms/${file}`)));
    const leaked = index.match(/website/gi) ?? [];
    const unserved = served.filter((response) => !response.ok()).map((response) => response.url());
    if (!res.ok() || leaked.length || unserved.length) {
      throw new Error(`index ${res.status()}, website mentions in the index: ${leaked.length}, unserved: ${unserved.join(', ') || 'none'}`);
    }
  });

  results.push(pageErrors.length === 0 ? 'OK  zero pageerror' : `KO  ${pageErrors.length} pageerror(s)`);
  await page.close();
  return results;
}

export { suite };
