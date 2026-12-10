import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Meter accessibility', () => {
  describe('axe', () => {
    it.each([
      'aria-label',
      'aria-labelledby',
      'aria-valuetext',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="meter"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
