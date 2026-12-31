import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('Tile rendering', () => {
  it('should render the component', async() => {
    await gotoStory(page, 'rendering/render');

    expect(await page.waitForSelector('[data-testid="render"]')).not.toBeNull();
  });

  describe('custom style', () => {
    it('should render with custom style applied', async() => {
      await gotoStory(page, 'rendering/custom-style');

      const tile = await page.waitForSelector('[data-testid="custom-style"]');
      const height = await tile?.evaluate((el: Element) => el.getBoundingClientRect().height);

      expect(height).toBe(42);
    });
  });

  describe('selected', () => {
    it.each(['aluminium-dark', 'white-label-dark'])('should tell the selected tile and its alt container by their background in %s', async(theme) => {
      await gotoStory(page, 'rendering/selected');

      const getBackground = (testId: string): Promise<string> => page.$eval(`[data-testid="${testId}"]`, (el: Element) => getComputedStyle(el).backgroundColor);
      const lightUnselected = await getBackground('unselected');

      await page.addStyleTag({ path: require.resolve(`@ovhcloud/ods-themes/${theme}/css`) });

      const unselected = await getBackground('unselected');
      const selected = await getBackground('selected');
      const altContainer = await getBackground('selected-alt-container');

      expect(unselected).not.toBe(lightUnselected);
      expect([unselected, selected, altContainer]).not.toContain('rgba(0, 0, 0, 0)');
      expect(selected).not.toBe(unselected);
      expect(selected).not.toBe(altContainer);
    });
  });
});
