import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Modal accessibility', () => {
  describe('axe', () => {
    it.each([
      'alert-dialog',
      'aria-label',
      'aria-labelled-by',
      'non-dismissible',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="modal-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
