import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('VisuallyHidden accessibility', () => {
  describe('axe', () => {
    it.each([
      'icon-button',
      'link-context',
      'status',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="visually-hidden"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
