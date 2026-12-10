import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Avatar accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'initials',
      'meaningful',
      'with-image',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="avatar"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
