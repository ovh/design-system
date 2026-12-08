import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('SkipLink rendering', () => {
  it('should render the component', async() => {
    await gotoStory(page, 'rendering/render');

    expect(await page.waitForSelector('[data-ods="skip-link"]')).not.toBeNull();
  });

  describe('custom style', () => {
    it('should render with custom style applied', async() => {
      await gotoStory(page, 'rendering/custom-style');

      const skipLink = await page.waitForSelector('[data-ods="skip-link"]');
      const height = await skipLink?.evaluate((el: Element) => el.getBoundingClientRect().height);

      expect(height).toBe(42);
    });
  });

  describe('visibility', () => {
    beforeEach(async() => {
      await gotoStory(page, 'rendering/render');
      await page.waitForSelector('[data-testid="render"]');
    });

    it('should stay out of the screen while none of its links has the focus', async() => {
      const bottom = await page.$eval('[data-testid="render"]', (el) => el.getBoundingClientRect().bottom);

      expect(bottom).toBeLessThanOrEqual(0);
    });

    it('should show all its links while one of them has the focus', async() => {
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.waitForFunction(() => document.querySelector('[data-testid="render"]')!.getBoundingClientRect().top >= 0);

      const tops = await page.$$eval('[data-testid="render"] a', (links) => links.map((link) => link.getBoundingClientRect().top));

      expect(tops.every((top) => top >= 0)).toBe(true);
    });
  });

  it('should show its focused link over a fixed header of the application', async() => {
    await gotoStory(page, 'rendering/fixed-header');
    await page.focus('[data-testid="fixed-header"] a');
    await page.waitForFunction(() => document.querySelector('[data-testid="fixed-header"]')!.getAnimations().length === 0);

    expect(await page.$eval('[data-testid="fixed-header"] a', (link) => {
      const { height, left, top, width } = link.getBoundingClientRect();
      return link.contains(document.elementFromPoint(left + width / 2, top + height / 2));
    })).toBe(true);
  });
});
