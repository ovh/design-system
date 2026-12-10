import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Pagination accessibility', () => {
  describe('axe', () => {
    it.each([
      'all-controls',
      'default',
      'disabled',
      'links',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="pagination"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
