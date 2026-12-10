import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Toaster accessibility', () => {
  describe('axe', () => {
    it.each([
      'critical',
      'default',
      'non-dismissible',
      'with-icon',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="message"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
