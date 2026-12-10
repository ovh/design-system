import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Text accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'preset',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="text"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
