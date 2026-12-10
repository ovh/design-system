import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('FormField accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'invalid',
      'sub-label',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="form-field"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
