import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Icon accessibility', () => {
  describe('axe', () => {
    it.each([
      'decorative',
      'informative',
      'rating',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="icon"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
