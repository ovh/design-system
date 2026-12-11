import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('MessageBubble accessibility', () => {
  describe('axe', () => {
    it.each([
      'ai',
      'default',
      'error',
      'typing',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="message-bubble"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
