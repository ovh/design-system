import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

async function getFocusedThumbIndex(): Promise<number> {
  return page.evaluate(() => [...document.querySelectorAll('[role="slider"]')].indexOf(document.activeElement as Element));
}

describe('Range behavior', () => {
  describe('dual', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/dual');
      await page.waitForSelector('[role="slider"]');
    });

    // Each thumb used to pull the focus back from the other, freezing the page (fixed in 3230d330b).
    it('should keep the focus on each thumb in turn with Tab', async() => {
      await page.focus('[data-testid="before"]');
      await page.keyboard.press('Tab');

      expect(await getFocusedThumbIndex()).toBe(0);

      await page.keyboard.press('Tab');

      expect(await getFocusedThumbIndex()).toBe(1);
    });

    it('should move the thumb with the focus with the arrow keys, not the other one', async() => {
      await page.focus('[data-testid="before"]');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      await page.keyboard.press('ArrowLeft');

      const values = await page.$$eval('[role="slider"]', (thumbs) => thumbs.map((thumb) => thumb.getAttribute('aria-valuenow')));

      expect(values).toEqual(['20', '79']);
      expect(await getFocusedThumbIndex()).toBe(1);
    });
  });
});
