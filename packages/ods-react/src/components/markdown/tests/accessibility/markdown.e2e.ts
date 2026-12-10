import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Markdown accessibility', () => {
  describe('axe', () => {
    it.each([
      'custom-component',
      'default',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      // The root renders no ODS element: wait for the link both stories contain.
      await page.waitForSelector('[data-ods="link"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
