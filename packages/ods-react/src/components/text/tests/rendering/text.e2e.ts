import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('Text rendering', () => {
  describe('custom tag', () => {
    it('should render with custom HTML tag', async() => {
      await gotoStory(page, 'rendering/custom-tag');

      const text = await page.waitForSelector('[data-ods="text"]');
      const tagName = await text?.evaluate((el: Element) => el.tagName.toLowerCase());

      expect(tagName).toBe('span');
    });
  });
});
