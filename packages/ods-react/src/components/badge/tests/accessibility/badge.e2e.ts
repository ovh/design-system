import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Badge accessibility', () => {
  describe('axe', () => {
    it.each([
      'alternative-grouping',
      'grouping',
      'icon-only',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="badge"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    it('should have no violation on the with-tooltip story', async() => {
      await gotoStory(page, 'accessibility/with-tooltip');
      // The trigger gives the Badge its own data-ods: wait for the tooltip content.
      await page.waitForSelector('[data-ods="tooltip-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
