import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Card accessibility', () => {
  describe('axe', () => {
    it.each([
      'alternative-grouping',
      'default',
      'grouping',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="card"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
