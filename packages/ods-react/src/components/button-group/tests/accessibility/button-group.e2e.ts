import 'jest-puppeteer';
import { type Page } from 'puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

async function getItemStates(page: Page): Promise<(string | null)[][]> {
  return page.$$eval('[data-ods="button-group-item"]', (els) => els.map((el) => [
    el.getAttribute('role'),
    el.getAttribute('aria-checked'),
    el.getAttribute('aria-pressed'),
  ]));
}

async function getRootRole(page: Page): Promise<string | null> {
  return page.$eval('[data-ods="button-group"]', (el) => el.getAttribute('role'));
}

describe('ButtonGroup accessibility', () => {
  describe('axe', () => {
    it.each([
      'multiple',
      'single',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="button-group"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });

  describe('single', () => {
    beforeEach(async() => {
      await gotoStory(page, 'accessibility/single');
    });

    it('should expose a radio group of radios', async() => {
      expect(await getRootRole(page)).toBe('radiogroup');
      expect(await getItemStates(page)).toEqual([
        ['radio', 'true', null],
        ['radio', 'false', null],
        ['radio', 'false', null],
      ]);
    });

    it('should keep the checked item checked when clicked again', async() => {
      const [checked] = await page.$$('[data-ods="button-group-item"]');

      await checked.click();

      expect(await getItemStates(page)).toEqual([
        ['radio', 'true', null],
        ['radio', 'false', null],
        ['radio', 'false', null],
      ]);
    });

    it('should move the focus with the arrow keys and check with Space', async() => {
      await page.keyboard.press('Tab');
      await page.waitForFunction(() => document.activeElement?.textContent === 'Left');
      await page.keyboard.press('ArrowRight');
      await page.waitForFunction(() => document.activeElement?.textContent === 'Center');

      expect((await getItemStates(page)).map(([, checked]) => checked)).toEqual(['true', 'false', 'false']);

      await page.keyboard.press('Space');

      expect((await getItemStates(page)).map(([, checked]) => checked)).toEqual(['false', 'true', 'false']);
    });
  });

  describe('multiple', () => {
    beforeEach(async() => {
      await gotoStory(page, 'accessibility/multiple');
    });

    it('should expose a group of toggle buttons', async() => {
      expect(await getRootRole(page)).toBe('group');
      expect(await getItemStates(page)).toEqual([
        [null, null, 'true'],
        [null, null, 'false'],
        [null, null, 'false'],
      ]);
    });

    it('should release a pressed item when clicked again', async() => {
      const [pressed] = await page.$$('[data-ods="button-group-item"]');

      await pressed.click();

      expect((await getItemStates(page)).map(([, , isPressed]) => isPressed)).toEqual(['false', 'false', 'false']);
    });
  });
});
