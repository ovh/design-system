import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Popover accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'with-menu',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="popover-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
