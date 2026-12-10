import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Password accessibility', () => {
  describe('axe', () => {
    it.each([
      'clearable',
      'default',
      'disabled',
      'invalid',
      'loading',
      'read-only',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="password"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
