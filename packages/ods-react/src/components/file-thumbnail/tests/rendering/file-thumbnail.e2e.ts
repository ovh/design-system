import 'jest-puppeteer';
import { getTokenColor, gotoStory } from '../../../../helpers/test';

describe('FileThumbnail rendering', () => {
  it('should render the component', async() => {
    await gotoStory(page, 'rendering/render');

    expect(await page.waitForSelector('[data-ods="file-thumbnail"]')).not.toBeNull();
  });

  describe('read-only', () => {
    const getThumbnail = (): Promise<{ colors: string[], disabledOpacity: string, opacity: string, readOnlyColors: string[], removeButton: boolean | null }> => page.$eval('[data-ods="file-thumbnail"]', (element) => {
      const probe = document.body.appendChild(document.createElement('div'));
      probe.style.backgroundColor = 'var(--ods-semantic-color-surface-readonly)';
      probe.style.borderColor = 'var(--ods-semantic-color-border-readonly)';
      probe.style.opacity = 'var(--ods-semantic-opacity-disabled)';
      const getColors = (el: Element): string[] => [getComputedStyle(el).backgroundColor, getComputedStyle(el).borderTopColor];

      return {
        colors: getColors(element),
        disabledOpacity: getComputedStyle(probe).opacity,
        opacity: getComputedStyle(element).opacity,
        readOnlyColors: getColors(probe),
        removeButton: element.querySelector('button')?.disabled ?? null,
      };
    });

    it('should render the read-only look without a remove button', async() => {
      await gotoStory(page, 'rendering/read-only');
      const { colors, readOnlyColors, removeButton } = await getThumbnail();

      expect(colors).toEqual(readOnlyColors);
      expect(removeButton).toBeNull();
    });

    it('should not keep a column for the remove button', async() => {
      const getColumnCount = (): Promise<number> => page.$eval('[data-ods="file-thumbnail"]', (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length);

      await gotoStory(page, 'rendering/render');
      expect(await getColumnCount()).toBe(3);

      await gotoStory(page, 'rendering/read-only');
      expect(await getColumnCount()).toBe(2);

      await gotoStory(page, 'rendering/not-dismissible');
      expect(await getColumnCount()).toBe(2);
    });

    it('should render the disabled state when also disabled', async() => {
      await gotoStory(page, 'rendering/disabled-read-only');
      const { colors, disabledOpacity, opacity, readOnlyColors, removeButton } = await getThumbnail();

      expect(colors[0]).not.toBe(readOnlyColors[0]);
      expect(Number(disabledOpacity)).toBeLessThan(1);
      expect(opacity).toBe(disabledOpacity);
      expect(removeButton).toBe(true);
    });

    it('should not render a cancel button during the upload', async() => {
      await gotoStory(page, 'rendering/read-only-progress');
      const { removeButton } = await getThumbnail();

      expect(removeButton).toBeNull();
    });

    it('should outline the progress track', async() => {
      await gotoStory(page, 'rendering/read-only-progress');

      const { outlineColor, outlineStyle, outlineWidth } = await page.$eval('[data-ods="progress-bar"]', (element) => {
        const { outlineColor, outlineStyle, outlineWidth } = getComputedStyle(element);

        return { outlineColor, outlineStyle, outlineWidth };
      });

      expect(outlineStyle).toBe('solid');
      expect(parseFloat(outlineWidth)).toBeGreaterThan(0);
      expect(outlineColor).toBe(await getTokenColor(page, '--ods-semantic-color-border-accent'));
    });
  });
});
