import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Drawer accessibility', () => {
  describe('axe', () => {
    it.each([
      'aria-label',
      'aria-labelled-by',
      'backdrop',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="drawer-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
