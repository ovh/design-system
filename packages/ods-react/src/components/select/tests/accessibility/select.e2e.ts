import 'jest-puppeteer';
import { type SerializedAXNode } from 'puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Select accessibility', () => {
  it('should expose the disabled state of a disabled group and of its options', async() => {
    await gotoStory(page, 'accessibility/disabled-group');
    await page.waitForSelector('[role="option"]', { visible: true });

    const groups = await page.$$eval('[role="group"]', (elements) => elements.map((element) => element.getAttribute('aria-disabled')));
    const options = await page.$$eval('[role="option"]', (elements) => elements.map((element) => element.getAttribute('aria-disabled')));

    expect(groups).toEqual([null, 'true']);
    expect(options).toEqual([null, null, 'true', 'true']);
  });

  it('should not select an option of a disabled group', async() => {
    await gotoStory(page, 'accessibility/disabled-group');
    await page.waitForSelector('[role="option"]', { visible: true });

    const parrot = (await page.$$('[role="option"]'))[2];
    await parrot!.click();

    expect(await parrot!.evaluate((element) => element.getAttribute('aria-selected'))).toBe('false');
    expect(await page.$eval('[role="combobox"]', (element) => element.textContent?.trim())).not.toContain('Parrot');
  });

  // Keyboard navigation and typeahead read the collection, not the rendered items. Dog is highlighted on
  // open: two ArrowDown would reach Parrot, the arrows loop past the last option.
  it.each([
    ['arrow keys', ['ArrowDown', 'ArrowDown']],
    ['typeahead', ['p']],
  ])('should not select an option of a disabled group with the %s', async(_, keys) => {
    await gotoStory(page, 'accessibility/disabled-group-closed');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.waitForSelector('[role="option"]', { visible: true });

    await keys.reduce((previous, key) => previous.then(() => page.keyboard.press(key)), Promise.resolve());
    await page.keyboard.press('Enter');

    const selected = await page.$$eval('[role="option"][aria-selected="true"]', (elements) => elements.map((element) => element.textContent?.trim()));

    expect(selected).not.toContain('Parrot');
    expect(selected).not.toContain('Canary');
  });

  it('should keep the checkbox of a multiple option out of the accessibility tree', async() => {
    await gotoStory(page, 'accessibility/multiple');
    await page.waitForSelector('[role="option"]', { visible: true });

    const listbox = await page.$('[role="listbox"]');
    const flatten = (node?: SerializedAXNode | null): SerializedAXNode[] => node ? [node, ...(node.children ?? []).flatMap(flatten)] : [];
    const nodes = flatten(await page.accessibility.snapshot({ interestingOnly: false, root: listbox! }));

    expect(nodes.filter(({ role }) => role === 'option').map(({ name, selected }) => ({ name, selected: !!selected }))).toEqual([
      { name: 'Dog', selected: true },
      { name: 'Cat', selected: false },
      { name: 'Parrot', selected: false },
    ]);
    expect(nodes.filter(({ role }) => role === 'checkbox')).toEqual([]);
  });

  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'invalid',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="select"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    it.each([
      'disabled-group',
      'multiple',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="select-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
