import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Accordion accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'item-disabled',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="accordion"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
