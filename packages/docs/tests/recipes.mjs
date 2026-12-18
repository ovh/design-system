// Recipe pages: the README cases the page lays out (Do's & don'ts, a README opening on a
// sub-heading, a TODO placeholder), the components and source sections, the preview on a phone,
// the gallery tag filter and its URL, the tags of a recipe as links, the scroll position when a gallery card opens its page and back, the card
// headings on a component page, the feature list tooltip triggers, and the preview in the theme picked.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeChecker, pickScheme, waitHydrated } from './helpers.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const ts = require('typescript');
const recipeJson = require('@ovhcloud/ods-recipes/json');

async function loadTsModule(path) {
  const src = readFileSync(path, 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return import(`data:text/javascript,${encodeURIComponent(js)}`);
}

async function suite(browser, { base, version }) {
  const results = [];
  const check = makeChecker(results);
  // The labels the gallery and the tag links show.
  const { tagLabel } = await loadTsModule(resolve(here, '../src/doc/ports/recipes/galleryTag.ts'));
  const root = `${base}/v${version}`;
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('pageerror', (err) => pageErrors.push(String(err)));

  // The one-line summary is the paragraph right before the preview block.
  const hasSummary = () => page.evaluate(() => {
    const previous = document.querySelector('[class*="recipe-page__block"]')?.previousElementSibling;
    return previous?.tagName === 'P' && !!previous.querySelector('em');
  });

  const open = async (key) => {
    await page.goto(`${root}/recipes/${key}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#source-code', { state: 'attached', timeout: 15000 });
  };

  await check('a README with Do\'s & don\'ts shows them as two lists (chat)', async () => {
    await open('chat');
    await page.waitForSelector('#dos-don-ts', { state: 'attached' });
    const dos = await page.locator('.doc__best-practices-col:first-child li').count();
    const donts = await page.locator('.doc__best-practices-col:last-child li').count();
    if (dos !== 5 || donts !== 5 || !(await hasSummary())) {
      throw new Error(`${dos} do, ${donts} don't (README: 5 and 5), summary ${await hasSummary()}`);
    }
  });

  await check('the components used link to their pages (chat)', async () => {
    const links = page.locator('ul[class*="recipe-page__components"] a');
    const hrefs = await links.evaluateAll((all) => all.map((link) => new URL(link.href).pathname));
    if (!hrefs.length || hrefs.some((href) => !/\/components\/[a-z-]+$/.test(href))) {
      throw new Error(hrefs.join(', ') || 'no link');
    }
    await links.first().click();
    await page.waitForURL(`**${hrefs[0]}`, { timeout: 10000 });
  });

  await check('the source code shows its tabs and code (chat)', async () => {
    await open('chat');
    const source = page.locator('[class*="recipe-page__block"]').last();
    await source.locator('pre').first().waitFor({ timeout: 15000 }).catch(() => {});
    const tabs = await source.locator('[role="tab"]').count();
    const code = await source.locator('pre').count();
    if (!tabs || !code) {
      throw new Error(`${tabs} tab(s), ${code} code block(s)`);
    }
  });

  await check('a README opening on a sub-heading has no summary, its sections stay (status-modal)', async () => {
    await open('status-modal');
    const summary = await hasSummary();
    const overview = await page.locator('#overview').count();
    const variants = await page.locator('#variants').count();
    if (summary || !overview || !variants) {
      throw new Error(`summary ${summary}, overview ${overview}, variants ${variants}`);
    }
  });

  await check('a TODO README shows no overview (data-grid-with-query-filter)', async () => {
    await open('data-grid-with-query-filter');
    if (await page.locator('#overview').count()) {
      throw new Error('an Overview section is shown');
    }
  });

  await check('a preview wider than a phone scrolls instead of being cut (data-grid-with-query-filter)', async () => {
    await page.setViewportSize({ height: 800, width: 375 });
    await open('data-grid-with-query-filter');
    const canvas = page.locator('[class*="recipe-card__inner__canvas"]').first();
    await canvas.waitFor({ timeout: 15000 });
    await page.waitForTimeout(1500);
    const state = await canvas.evaluate((el) => ({
      overflowX: getComputedStyle(el).overflowX,
      overflows: el.scrollWidth > el.clientWidth,
    }));
    if (state.overflows && state.overflowX === 'hidden') {
      throw new Error('the preview overflows its card and is cut');
    }
    await page.setViewportSize({ height: 800, width: 1280 });
  });

  // What the gallery must show is computed from the recipes themselves, never listed here.
  const recipes = recipeJson.list.components.map((key) => recipeJson.component[key]);
  const allTags = [...new Set(recipes.flatMap((recipe) => recipe.tags))].sort();
  const namesWith = (tags, term = '') => recipes
    .filter((recipe) => tags.every((tag) => recipe.tags.includes(tag)))
    .filter((recipe) => !term || recipe.name.toLowerCase().includes(term) || recipe.tags.some((tag) => tag.includes(term)))
    .map((recipe) => recipe.name)
    .sort();
  const galleryNames = page.locator('[class*="recipe-card__inner__header"] a');
  const tagFilter = page.getByRole('combobox', { exact: true, name: 'Filter by tag (match all)' });
  // The trailing slash: tests/ghpages-server.mjs redirects a folder without it, and drops the query.
  const openGallery = async (query = '') => {
    await page.goto(`${root}/recipes/components/${query}`, { waitUntil: 'domcontentloaded' });
    await page.locator('[class*="gallery-toolbar__count"]').waitFor({ timeout: 15000 });
  };
  const selectedTags = () => page.locator('[data-ods="combobox-control"] [data-ods="tag"]').allTextContents()
    .then((all) => all.map((text) => text.trim()).sort());
  const selectTag = async (tag) => {
    await tagFilter.fill(tagLabel(tag));
    await page.locator('[data-ods="combobox-content"] [role="option"]', { hasText: tagLabel(tag) }).click();
  };
  const expectGallery = async (label, expected, selected) => {
    const state = async () => ({
      counted: (await page.locator('[class*="gallery-toolbar__count"]').textContent())?.replace(/\s+/g, ' ').trim(),
      empty: (await page.locator('[class*="recipes__grid__empty"]').allTextContents()).join('').trim(),
      selected: await selectedTags(),
      shown: (await galleryNames.allTextContents()).sort(),
    });
    const wanted = {
      counted: `${expected.length} / ${recipes.length}`,
      // Tags that no recipe carries together are named as the cause, as the "match all" rule is not visible.
      empty: expected.length ? '' : (selected.length > 1 && !namesWith(selected).length ? 'No recipe carries all the selected tags' : 'No recipe matches your filters'),
      selected: selected.map(tagLabel).sort(),
      shown: expected,
    };
    let last;
    for (let attempt = 0; attempt < 20; attempt++) {
      last = await state();
      if (JSON.stringify(last) === JSON.stringify(wanted)) {
        return;
      }
      await page.waitForTimeout(100);
    }
    throw new Error(`${label}: shows ${last.shown.join(', ') || 'none'}, count ${last.counted}, empty state ${last.empty}, selected ${last.selected.join(', ') || 'none'}`);
  };

  await check('the gallery filter is named "Filter by tag (match all)" and offers the tags the recipes declare', async () => {
    await openGallery();
    await tagFilter.click();
    const options = await page.locator('[data-ods="combobox-content"] [role="option"]').allTextContents();
    const wanted = allTags.map(tagLabel);
    if (options.map((option) => option.trim()).join() !== wanted.join()) {
      throw new Error(`options ${options.join(', ') || 'none'}, wanted ${wanted.join(', ')}`);
    }
    await page.keyboard.press('Escape');
  });

  await check('selecting a tag shows the recipes that declare it, a second tag those that declare both', async () => {
    await openGallery();
    await selectTag('form');
    await expectGallery('form', namesWith(['form']), ['form']);
    await selectTag('interactive');
    await expectGallery('form + interactive', namesWith(['form', 'interactive']), ['form', 'interactive']);
    if (!namesWith(['form']).length || namesWith(['form', 'ai']).length) {
      throw new Error('the recipes changed: pick other tags for this check');
    }
    await selectTag('ai');
    await expectGallery('form + interactive + ai', [], ['form', 'interactive', 'ai']);
  });

  await check('the selected tags are kept in the URL, and browser back restores the previous selection', async () => {
    await openGallery();
    await selectTag('form');
    await page.waitForURL('**/recipes/components?tags=form', { timeout: 5000 });
    await selectTag('interactive');
    await page.waitForURL('**/recipes/components?tags=form%2Cinteractive', { timeout: 5000 });
    await page.goBack();
    await page.waitForURL('**/recipes/components?tags=form', { timeout: 5000 });
    await expectGallery('after back', namesWith(['form']), ['form']);
    await page.goBack();
    await page.waitForURL('**/recipes/components', { timeout: 5000 });
    await expectGallery('after a second back', namesWith([]), []);
    await page.goForward();
    await expectGallery('after forward', namesWith(['form']), ['form']);
  });

  await check('a gallery URL with tags opens filtered, with the tags selected', async () => {
    await openGallery('?tags=cart');
    await expectGallery('?tags=cart', namesWith(['cart']), ['cart']);
    await openGallery('?tags=cart,product');
    await expectGallery('?tags=cart,product', namesWith(['cart', 'product']), ['cart', 'product']);
  });

  await check('an unknown or empty tag in the URL is ignored', async () => {
    for (const query of ['?tags=nope', '?tags=', '?tags=,,']) {
      await openGallery(query);
      await expectGallery(query, namesWith([]), []);
    }
    await openGallery('?tags=nope,cart');
    await expectGallery('?tags=nope,cart', namesWith(['cart']), ['cart']);
  });

  await check('the text search matches a name or a tag and combines with the tag filter', async () => {
    await openGallery('?tags=product');
    const search = page.getByRole('searchbox', { name: 'Filter recipes' });
    for (const term of ['cart', 'media', 'chat']) {
      await search.fill(term);
      await expectGallery(`product + "${term}"`, namesWith(['product'], term), ['product']);
    }
    // "cart" is a tag, in no recipe name: the search alone still finds it.
    await openGallery();
    await search.fill('cart');
    await expectGallery('"cart"', namesWith([], 'cart'), []);
    if (!namesWith([], 'cart').length || !namesWith(['product'], 'media').length || namesWith(['product'], 'chat').length) {
      throw new Error('the recipes changed: pick other terms for this check');
    }
  });

  const tagLinks = (scope) => scope.getByRole('list', { name: 'Tags' }).getByRole('link');
  const chat = recipeJson.component.chat;

  await check('a recipe page lists its tags as links, above the summary (chat)', async () => {
    await open('chat');
    const labels = (await tagLinks(page).allTextContents()).map((label) => label.trim());
    const wanted = chat.tags.map(tagLabel);
    const beforePreview = await page.evaluate(() => {
      const list = document.querySelector('ul[aria-label="Tags"]');
      const preview = document.querySelector('[class*="recipe-page__block"]');
      return !!list && !!preview && !!(list.compareDocumentPosition(preview) & Node.DOCUMENT_POSITION_FOLLOWING);
    });
    if (labels.join() !== wanted.join() || !beforePreview || !(await hasSummary())) {
      throw new Error(`tags ${labels.join(', ') || 'none'}, wanted ${wanted.join(', ')}, before the preview ${beforePreview}, summary ${await hasSummary()}`);
    }
  });

  await check('a tag of a recipe page opens the gallery filtered on it (chat)', async () => {
    await open('chat');
    const tag = chat.tags[0];
    await tagLinks(page).filter({ hasText: tagLabel(tag) }).click();
    await page.waitForURL(`**/recipes/components?tags=${tag}`, { timeout: 10000 });
    await expectGallery(`from the "${tag}" tag`, namesWith([tag]), [tag]);
  });

  await check('a gallery opened on ?tags= hydrates with its filter and no error', async () => {
    const errorsBefore = pageErrors.length;
    await page.goto(`${root}/recipes/components/?tags=form`, { waitUntil: 'domcontentloaded' });
    await waitHydrated(page);
    await expectGallery('hydrated from ?tags=form', namesWith(['form']), ['form']);
    if (pageErrors.length !== errorsBefore) {
      throw new Error(pageErrors.slice(errorsBefore).join(' / ').slice(0, 200));
    }
  });

  await check('each tag link of a recipe page is named after its tag', async () => {
    await open('chat');
    const names = await tagLinks(page).evaluateAll((all) => all.map((link) => link.getAttribute('aria-label')));
    const wanted = chat.tags.map((tag) => `Recipes tagged ${tagLabel(tag)}`);
    if (names.join('|') !== wanted.join('|')) {
      throw new Error(`names ${names.join(', ') || 'none'}, wanted ${wanted.join(', ')}`);
    }
  });

  await check('a tag link is reached with the keyboard and shows a focus ring (chat)', async () => {
    await open('chat');
    const link = tagLinks(page).first();
    // Focus set from the keyboard: Tab from the element right before the link in the tab order.
    await link.evaluate((el) => {
      const focusable = [...document.querySelectorAll('a[href], button, input, [tabindex]:not([tabindex="-1"])')];
      focusable[focusable.indexOf(el) - 1]?.focus();
    });
    await page.keyboard.press('Tab');
    const state = await link.evaluate((el) => ({
      focused: document.activeElement === el,
      style: getComputedStyle(el).outlineStyle,
      visible: el.matches(':focus-visible'),
      width: parseFloat(getComputedStyle(el).outlineWidth),
    }));
    if (!state.focused || !state.visible || state.style === 'none' || !(state.width > 0)) {
      throw new Error(JSON.stringify(state));
    }
  });

  await check('a gallery card shows the tags of its recipe, each a link to the filtered gallery', async () => {
    await openGallery();
    const card = page.locator('[class*="recipe-card__inner"]', { has: page.getByRole('link', { exact: true, name: chat.name }) }).first();
    const links = tagLinks(card);
    const labels = (await links.allTextContents()).map((label) => label.trim());
    const hrefs = await links.evaluateAll((all) => all.map((link) => `${new URL(link.href).pathname.split('/').slice(-2).join('/')}${new URL(link.href).search}`));
    const wantedHrefs = chat.tags.map((tag) => `recipes/components?tags=${tag}`);
    if (labels.join() !== chat.tags.map(tagLabel).join() || hrefs.join() !== wantedHrefs.join()) {
      throw new Error(`tags ${labels.join(', ') || 'none'}, links ${hrefs.join(', ') || 'none'}`);
    }
    await links.last().click();
    await expectGallery('from a card tag', namesWith([chat.tags.at(-1)]), [chat.tags.at(-1)]);
  });

  await check('the related recipes of a component page show their tags (tooltip)', async () => {
    await page.goto(`${root}/components/tooltip/examples`, { waitUntil: 'domcontentloaded' });
    await page.locator('[class*="recipe-card__inner__header"]').first().waitFor({ timeout: 15000 });
    const cards = await page.locator('[class*="recipe-card__inner__header"]').count();
    const lists = await page.getByRole('list', { name: 'Tags' }).count();
    if (!cards || lists !== cards) {
      throw new Error(`${cards} card(s), ${lists} tag list(s)`);
    }
  });

  await check('a gallery card opens its recipe at the top of the page', async () => {
    await page.goto(`${root}/recipes/components`, { waitUntil: 'domcontentloaded' });
    const links = page.locator('[class*="recipe-card__inner__header"] a');
    await links.last().waitFor({ timeout: 15000 });
    await links.last().scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => document.querySelector('.shell__content')?.scrollTop ?? 0);
    const href = await links.last().evaluate((link) => new URL(link.href).pathname);
    await links.last().click();
    await page.waitForURL(`**${href}`, { timeout: 10000 });
    await page.waitForSelector('#source-code', { state: 'attached', timeout: 15000 });
    const after = await page.evaluate(() => document.querySelector('.shell__content')?.scrollTop ?? 0);
    if (before === 0 || after !== 0) {
      throw new Error(`scrollTop ${before} on the gallery, ${after} on the recipe`);
    }
    await page.goBack();
    await page.waitForURL('**/recipes/components', { timeout: 10000 });
    await page.waitForFunction((top) => Math.abs((document.querySelector('.shell__content')?.scrollTop ?? 0) - top) <= 1, before, { timeout: 5000 })
      .catch(async () => {
        const back = await page.evaluate(() => document.querySelector('.shell__content')?.scrollTop ?? 0);
        throw new Error(`back on the gallery at scrollTop ${back}, left at ${before}`);
      });
  });

  await check('a component page left after using its table of contents comes back to its position', async () => {
    // Reached in-app, as a reader would: its history entry carries a router key, unlike a page load.
    await open('chat');
    const link = page.locator('ul[class*="recipe-page__components"] a').first();
    const href = await link.evaluate((el) => new URL(el.href).pathname);
    await link.evaluate((el) => el.click());
    await page.waitForURL(`**${href}`, { timeout: 10000 });
    const toc = page.locator('.doc-layout__toc-node').nth(2);
    await toc.waitFor({ timeout: 15000 });
    await toc.click();
    // Once the smooth scroll to the section is over, the reader scrolls on.
    const left = await page.evaluate(async () => {
      const pane = document.querySelector('.shell__content');
      const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      for (let previous = -1; previous !== pane.scrollTop; await wait(200)) {
        previous = pane.scrollTop;
      }
      pane.scrollTop += 400;
      await wait(200);
      return pane.scrollTop;
    });
    await page.locator('.shell__sidebar').getByText('Datepicker', { exact: true }).click();
    await page.waitForFunction(() => document.title.startsWith('Datepicker —'), null, { timeout: 10000 });
    await page.goBack();
    await page.waitForURL(`**${href}#*`, { timeout: 10000 });
    // The demos of the page size themselves above the position: it must hold once they have.
    await page.waitForTimeout(2500);
    const back = await page.evaluate(() => document.querySelector('.shell__content')?.scrollTop ?? 0);
    if (Math.abs(back - left) > 1) {
      throw new Error(`back on ${href} at scrollTop ${back}, left at ${left}`);
    }
  });

  await check('the recipes of a component page are h3 cards under its "Recipes" h2 (tooltip)', async () => {
    await page.goto(`${root}/components/tooltip/examples`, { waitUntil: 'domcontentloaded' });
    const titles = page.locator('[class*="recipe-card__inner__header"]');
    await titles.first().waitFor({ timeout: 15000 });
    const tags = [...new Set(await titles.evaluateAll((all) => all.map((title) => title.tagName)))];
    const recipes = await page.locator('h2#recipes').count();
    if (tags.join() !== 'H3' || !recipes) {
      throw new Error(`card titles ${tags.join(', ')}, "Recipes" h2 ${recipes}`);
    }
  });

  await check('the feature list tooltip icons are named buttons (feature-list)', async () => {
    await open('feature-list');
    const triggers = page.locator('[data-ods="tooltip-trigger"][aria-label^="More information about"]');
    await triggers.first().waitFor({ state: 'attached', timeout: 15000 });
    const roles = [...new Set(await triggers.evaluateAll((all) => all.map((trigger) => trigger.getAttribute('role'))))];
    if (roles.join() !== 'button') {
      throw new Error(`role ${roles.join(', ')}`);
    }
  });

  await check('the preview paints the surface and the text color of the brand and scheme picked in the topbar (chat, feature-list)', async () => {
    const pickBrand = async (label) => {
      await waitHydrated(page);
      await page.getByRole('combobox', { name: 'Theme' }).click();
      await page.getByRole('option', { name: label }).click();
    };
    // The background each preview paints and the color of its first text, against the surface and the text color the
    // page itself resolves.
    const readColors = async () => {
      const colors = {};
      for (const [key, surface] of [['chat', 'raised'], ['feature-list', 'page']]) {
        await open(key);
        colors[key] = await page.locator('[class*="recipe-card__inner__canvas__preview"]').evaluate((preview, name) => {
          const probe = document.body.appendChild(document.createElement('div'));
          probe.style.backgroundColor = `var(--ods-semantic-color-surface-${name})`;
          probe.style.color = 'var(--ods-semantic-color-content-text)';
          const { backgroundColor, color } = getComputedStyle(probe);
          probe.remove();
          return {
            ground: { expected: backgroundColor, painted: getComputedStyle(preview).backgroundColor },
            text: { expected: color, painted: getComputedStyle(preview.querySelector('[data-ods="text"]')).color },
          };
        }, surface);
      }
      return colors;
    };

    const aluminiumLight = await readColors();
    await pickScheme(page, 'Dark');
    const aluminiumDark = await readColors();
    await pickScheme(page, 'Light');
    await pickBrand('Blue Jeans');
    const blueJeansLight = await readColors();
    await pickBrand('Aluminium');
    await pickScheme(page, 'System');

    const failures = [];
    for (const [theme, colors] of Object.entries({ aluminiumDark, aluminiumLight, blueJeansLight })) {
      for (const [key, recipe] of Object.entries(colors)) {
        for (const [part, { expected, painted }] of Object.entries(recipe)) {
          if (painted !== expected) {
            failures.push(`${theme} ${key} ${part}: ${painted} painted, ${expected} on the page`);
          }
        }
      }
    }
    // Each pair below differs from the default theme by design: an equal value would mean the theme was not applied.
    const pairs = [['aluminiumDark', 'chat', 'ground'], ['aluminiumDark', 'chat', 'text'], ['aluminiumDark', 'feature-list', 'ground'], ['blueJeansLight', 'feature-list', 'ground']];
    for (const [theme, key, part] of pairs) {
      const { expected } = { aluminiumDark, blueJeansLight }[theme][key][part];
      if (expected === aluminiumLight[key][part].expected) {
        failures.push(`${theme} ${key} ${part}: same as aluminiumLight (${expected})`);
      }
    }
    if (failures.length) {
      throw new Error(failures.join('; '));
    }
  });

  results.push(pageErrors.length === 0 ? 'OK  zero pageerror' : `KO  ${pageErrors.length} pageerror(s)`);
  await page.close();
  return results;
}

export { suite };
