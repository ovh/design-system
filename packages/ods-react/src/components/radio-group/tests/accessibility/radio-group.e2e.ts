import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('RadioGroup accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled-group',
      'disabled-item',
      'invalid',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="radio-group"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
