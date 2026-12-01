import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('Divider rendering', () => {
  describe('classes', () => {
    it('should not render any undefined class', async() => {
      await gotoStory(page, 'rendering/render');

      const divider = await page.waitForSelector('[data-testid="render"]');
      const className = await divider!.evaluate((el: Element) => el.className);

      expect(className).not.toContain('undefined');
    });
  });
});
