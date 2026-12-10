import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Button accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'icon-only',
      'labelled-by',
      'loading',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="button"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
