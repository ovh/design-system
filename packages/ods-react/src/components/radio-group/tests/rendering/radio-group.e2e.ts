import 'jest-puppeteer';
import { getTokenColor, gotoStory } from '../../../../helpers/test';

describe('RadioGroup rendering', () => {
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

    it.each(['checked', 'checked-invalid'])('should keep the dot of a %s radio visible in forced colors', async(story) => {
      const session = await page.createCDPSession();
      await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'active' }] });
      await gotoStory(page, `rendering/${story}`);

      const { control, dot, dotWidth, invalid, scale, text } = await page.$eval(`[data-testid="${story}"]`, (el: Element) => ({
        control: getComputedStyle(el).backgroundColor,
        dot: getComputedStyle(el, '::before').borderTopColor,
        dotWidth: getComputedStyle(el, '::before').borderTopWidth,
        invalid: el.hasAttribute('data-invalid'),
        scale: getComputedStyle(el, '::before').transform,
        text: getComputedStyle(el).color,
      }));

      await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'forced-colors', value: 'none' }] });
      await session.detach();

      expect(invalid).toBe(story === 'checked-invalid');
      expect(scale).toBe('matrix(1, 0, 0, 1, 0, 0)');
      expect(dotWidth).toBe('2px');
      expect(dot).toBe(text);
      expect(dot).not.toBe(control);
    });
  });
});
