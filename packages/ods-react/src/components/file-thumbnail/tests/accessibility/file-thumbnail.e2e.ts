import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('FileThumbnail accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'error',
      'progress',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="file-thumbnail"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
