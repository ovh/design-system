import 'jest-puppeteer';
import { getTokenColor, gotoStory } from '../../../../helpers/test';

describe('Checkbox rendering', () => {
  describe('checked', () => {
    it('should paint the hover with the solid control hover', async() => {
      await gotoStory(page, 'rendering/checked');

      const control = await page.waitForSelector('[data-testid="checked"]');
      const highlight = await getTokenColor(page, '--ods-semantic-color-interaction-control-solid-hover');
      const background = (): Promise<string | undefined> => control!.evaluate((el: Element) => getComputedStyle(el).backgroundColor);

      await control!.hover();
      await page.waitForFunction((el: Element, color: string) => getComputedStyle(el).backgroundColor === color, { timeout: 2000 }, control, highlight).catch(() => undefined);

      expect(await background()).toBe(highlight);
    });
  });

  describe('in a scroll container', () => {
    it('should not let the hidden input extend the document', async() => {
      await gotoStory(page, 'rendering/in-scroll-container');
      await page.waitForSelector('[data-ods="checkbox"] input');

      const [scrollHeight, clientHeight] = await page.evaluate(() => [
        document.documentElement.scrollHeight,
        document.documentElement.clientHeight,
      ]);

      expect(scrollHeight).toBe(clientHeight);
    });
  });
});
