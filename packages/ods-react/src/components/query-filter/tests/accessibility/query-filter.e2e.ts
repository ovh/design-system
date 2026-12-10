import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('QueryFilter accessibility', () => {
  describe('axe', () => {
    it.each([
      'aria-label',
      'in-form-field',
      'with-tags',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="query-filter"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    it('should have no violation on the open story', async() => {
      await gotoStory(page, 'accessibility/open');
      await page.waitForSelector('[data-ods="query-filter-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
