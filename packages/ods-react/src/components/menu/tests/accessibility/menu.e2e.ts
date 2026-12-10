import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Menu accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'group',
      'icon-trigger',
      'nested',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="menu-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
