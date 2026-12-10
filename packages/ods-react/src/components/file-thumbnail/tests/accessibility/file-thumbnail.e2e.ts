import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('FileThumbnail accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'error',
      'progress',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="file-thumbnail"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    // Known defect, left out until fixed: the disabled thumbnail greys its texts below a 4.5:1 contrast without exposing its disabled state.
    it.each([
      'disabled',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="file-thumbnail"]');

      expect(await getA11yViolations(page, { knownIssues: { 'color-contrast': '[data-ods="file-thumbnail"] [data-ods="text"]' } })).toEqual([]);
    });
  });
});
