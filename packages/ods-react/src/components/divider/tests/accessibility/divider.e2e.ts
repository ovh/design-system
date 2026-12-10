import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Divider accessibility', () => {
  it.each(['horizontal', 'vertical'])('should expose a %s separator', async(orientation) => {
    await gotoStory(page, `accessibility/${orientation}`);
    const divider = await page.waitForSelector(`[data-testid="${orientation}"]`);

    const node = await page.accessibility.snapshot({ interestingOnly: false, root: divider! });

    expect(node?.role).toBe('separator');
    expect(node?.orientation).toBe(orientation);
  });

  it('should not set aria-orientation once the separator role is removed', async() => {
    await gotoStory(page, 'accessibility/presentational');
    const divider = await page.waitForSelector('[data-testid="presentational"]');

    expect(await divider?.evaluate((element) => element.getAttribute('aria-orientation'))).toBeNull();
  });

  describe('axe', () => {
    it.each([
      'horizontal',
      'presentational',
      'vertical',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="divider"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
