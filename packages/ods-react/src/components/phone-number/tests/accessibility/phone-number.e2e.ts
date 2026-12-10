import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('PhoneNumber accessibility', () => {
  describe('axe', () => {
    it.each([
      'clearable',
      'control-only',
      'default',
      'disabled',
      'invalid',
      'read-only',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="phone-number"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
