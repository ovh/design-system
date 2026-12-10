import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Table accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'striped',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="table"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
