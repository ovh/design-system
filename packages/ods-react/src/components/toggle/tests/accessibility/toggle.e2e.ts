import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Toggle accessibility', () => {
  describe('axe', () => {
    it.each([
      'aria-label',
      'disabled',
      'invalid',
      'label',
      'with-labels',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="toggle"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
