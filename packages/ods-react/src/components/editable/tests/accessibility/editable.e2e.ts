import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Editable accessibility', () => {
  describe('axe', () => {
    it.each([
      'custom-actions',
      'default',
      'editing',
      'empty',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="editable"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
