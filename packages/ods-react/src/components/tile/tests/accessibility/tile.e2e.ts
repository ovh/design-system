import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Tile accessibility', () => {
  describe('axe', () => {
    it.each([
      'disabled',
      'with-checkbox',
      'with-radio-group',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="tile"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
