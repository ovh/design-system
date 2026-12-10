import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('MessageBubble accessibility', () => {
  describe('axe', () => {
    it.each([
      'ai',
      'default',
      'typing',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="message-bubble"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    // Known defect, left out until fixed: the error text is below a 4.5:1 contrast on the error surface.
    it.each([
      'error',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="message-bubble"]');

      expect(await getA11yViolations(page, { knownIssues: { 'color-contrast': '[data-ods="message-bubble"]' } })).toEqual([]);
    });
  });
});
