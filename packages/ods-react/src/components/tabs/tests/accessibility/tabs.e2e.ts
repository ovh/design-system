import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Tabs accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'switch',
      'with-arrows',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="tabs"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
