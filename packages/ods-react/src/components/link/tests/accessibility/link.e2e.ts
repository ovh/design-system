import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Link accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'file-download',
      'icon-only',
      'new-tab',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="link"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
