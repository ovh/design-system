import 'jest-puppeteer';
import { getA11yViolations, getTokenColor, gotoStory } from '../../../../helpers/test';

describe('Tile accessibility', () => {
  const getOutline = (): Promise<string[]> => page.$eval('[data-ods="tile"]', (element) => {
    const { outlineOffset, outlineWidth } = getComputedStyle(element);
    return [outlineWidth, outlineOffset];
  });

  it.each([
    'focusable-root',
    'with-checkbox',
    'with-radio-group',
  ])('should show the focus ring on the selected tile on keyboard focus in the %s story', async(story) => {
    await gotoStory(page, `accessibility/${story}`);
    await page.waitForSelector('[data-ods="tile"]');

    expect(await getOutline()).toEqual(['1px', '0px']);

    await page.keyboard.press('Tab');

    expect(await getOutline()).toEqual(['2px', '2px']);
    expect(await page.$eval('[data-ods="tile"]', (element) => getComputedStyle(element).outlineColor)).toBe(await getTokenColor(page, '--ods-semantic-color-focus'));
  });

  it('should keep the selection outline when a click focuses the control', async() => {
    await gotoStory(page, 'accessibility/with-checkbox');
    const label = await page.waitForSelector('[data-ods="checkbox-label"]');

    await label?.click();

    expect(await page.evaluate(() => document.activeElement?.matches('[data-ods="tile"] input'))).toBe(true);
    expect(await getOutline()).toEqual(['1px', '0px']);
  });

  describe('axe', () => {
    it.each([
      'disabled',
      'with-checkbox',
      'with-radio-group',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="tile"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
