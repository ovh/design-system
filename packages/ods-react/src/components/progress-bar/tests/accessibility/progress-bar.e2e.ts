import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('ProgressBar accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'indeterminate',
      'value',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="progress-bar"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
