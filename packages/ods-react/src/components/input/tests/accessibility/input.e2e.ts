import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Input accessibility', () => {
  describe('axe', () => {
    it.each([
      'content',
      'default',
      'disabled',
      'invalid',
      'loading',
      'masked',
      'read-only',
      'search',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="input"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
