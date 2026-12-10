import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('PromptInput accessibility', () => {
  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'loading',
      'read-only',
      'with-files',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="prompt-input"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
