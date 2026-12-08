import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('SkipLink behavior', () => {
  async function follow(testId: string): Promise<void> {
    await page.focus(`[data-testid="${testId}"]`);
    await page.keyboard.press('Enter');
  }

  async function getState(id: string): Promise<{ classes: number, focused: boolean, hash: string, outline: string, tabIndex: string | null }> {
    return page.$eval(`#${id}`, (el) => ({
      classes: el.classList.length,
      focused: document.activeElement === el,
      hash: location.hash,
      outline: getComputedStyle(el).outlineStyle,
      tabIndex: el.getAttribute('tabindex'),
    }));
  }

  describe('scroll', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/scroll');
      await page.waitForSelector('[data-testid="to-tall-region"]');
    });

    it('should scroll the start of a target taller than the screen to the top', async() => {
      await follow('to-tall-region');

      expect(await page.$eval('#tall-region', (el) => Math.round(el.getBoundingClientRect().top))).toBe(0);
    });

    it('should leave the scroll padding of the page above the target', async() => {
      await page.evaluate(() => {
        document.documentElement.style.scrollPaddingTop = '60px';
      });
      await follow('to-tall-region');

      expect(await page.$eval('#tall-region', (el) => Math.round(el.getBoundingClientRect().top))).toBe(60);
    });
  });

  describe('targets', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/targets');
      await page.waitForSelector('[data-testid="to-region"]');
    });

    it('should focus a region without a focus ring nor a hash in the URL', async() => {
      await follow('to-region');

      expect(await getState('region')).toEqual({ classes: 1, focused: true, hash: '', outline: 'none', tabIndex: '-1' });
    });

    it('should give the region back its own attributes once it loses the focus', async() => {
      await follow('to-region');
      await page.keyboard.press('Tab');

      expect(await page.$eval('[data-testid="in-region"]', (el) => document.activeElement === el)).toBe(true);
      expect(await getState('region')).toEqual({ classes: 0, focused: false, hash: '', outline: 'none', tabIndex: null });
    });

    it('should keep the tabindex of a region that already had one', async() => {
      await follow('to-focusable-region');

      expect(await getState('focusable-region')).toEqual({ classes: 1, focused: true, hash: '', outline: 'none', tabIndex: '-1' });

      await page.keyboard.press('Tab');

      expect(await getState('focusable-region')).toEqual({ classes: 0, focused: false, hash: '', outline: 'none', tabIndex: '-1' });
    });

    it('should keep the focus ring of a focusable target', async() => {
      await follow('to-input');

      expect(await getState('input')).toEqual({ classes: 0, focused: true, hash: '', outline: 'auto', tabIndex: null });
    });

    it('should let the browser follow a link whose target does not exist', async() => {
      await follow('to-missing');

      expect(await page.evaluate(() => location.hash)).toBe('#missing');
    });

    it('should not move the focus when the integrator prevents the click', async() => {
      await follow('prevented');

      expect(await page.$eval('[data-testid="prevented"]', (el) => document.activeElement === el)).toBe(true);
    });

    // Followed with Enter: on macOS, a click with Control opens the context menu instead.
    it.each(['Alt', 'Control', 'Meta', 'Shift'] as const)('should leave a link followed with %s to the browser', async(key) => {
      // Records whether the link cancelled the click, then cancels it so that no tab opens.
      await page.evaluate(() => {
        window.addEventListener('click', (event) => {
          document.body.dataset.prevented = String(event.defaultPrevented);
          event.preventDefault();
        }, { once: true });
      });

      await page.focus('[data-testid="to-region"]');
      await page.keyboard.down(key);
      await page.keyboard.press('Enter');
      await page.keyboard.up(key);

      expect(await page.evaluate(() => document.body.dataset.prevented)).toBe('false');
      expect(await getState('region')).toEqual({ classes: 0, focused: false, hash: '', outline: 'none', tabIndex: null });
    });
  });
});
