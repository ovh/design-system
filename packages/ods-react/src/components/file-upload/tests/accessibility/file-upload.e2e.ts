import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('FileUpload accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'error',
      'uploading',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="file-upload"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
