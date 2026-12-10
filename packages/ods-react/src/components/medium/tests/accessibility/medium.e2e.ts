import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Medium accessibility', () => {
  describe('axe', () => {
    it.each([
      'caption',
      'default',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="medium"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
