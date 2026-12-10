import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Tag accessibility', () => {
  describe('axe', () => {
    it.each([
      'aria-roles',
      'disabled',
      'list',
      'status',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="tag"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
