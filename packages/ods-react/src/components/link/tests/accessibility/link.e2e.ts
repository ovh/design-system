import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Link accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'icon-only',
      'new-tab',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="link"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    // Known defect, left out until fixed: the icon-only link is narrower than 24px and the link
    // under it is within 24px of it, as in the documentation example.
    it.each([
      'file-download',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="link"]');

      expect(await getA11yViolations(page, { knownIssues: { 'target-size': '[data-ods="link"][aria-label]' } })).toEqual([]);
    });
  });
});
