import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Skeleton accessibility', () => {
  describe('axe', () => {
    it.each([
      'loading',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="skeleton"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
