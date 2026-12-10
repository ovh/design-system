import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Message accessibility', () => {
  describe('axe', () => {
    it.each([
      'alternative-grouping',
      'grouping',
      'roles',
      'statuses',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="message"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
