import 'jest-puppeteer';
import { type ElementHandle, type Page } from 'puppeteer';
import { gotoStory } from '../../../../helpers/test';
import { LOCALE } from '../../../../utils/locales';
import { INPUT_I18N, TRANSLATION } from '../../../input/src/constants/input-i18n';

async function getClearButton(page: Page): Promise<ElementHandle | null> {
  return page.$(`[data-ods="button"][aria-label="${TRANSLATION[INPUT_I18N.clearButton][LOCALE.en]}"]`);
}

async function getInputValue(page: Page): Promise<string> {
  return page.$eval('[data-ods="datepicker-control"]', (el) => (el as HTMLInputElement).value);
}

describe('Datepicker behavior', () => {
  describe('input', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/type-and-blur');
      await page.waitForSelector('[data-ods="datepicker"]');
    });

    it('should keep the typed date visible after blur', async() => {
      await page.type('[data-ods="datepicker-control"]', '01/01/2026');
      await page.keyboard.press('Tab');

      expect(await getInputValue(page)).not.toBe('');
    });
  });

  describe('date formatter', () => {
    const input = '[data-ods="datepicker-control"]';

    async function waitForValue(value: string): Promise<void> {
      await page.waitForFunction((selector, expected) => (document.querySelector(selector) as HTMLInputElement).value === expected, {}, input, value);
    }

    beforeEach(async() => {
      await gotoStory(page, 'behavior/date-formatter');
      await page.waitForSelector('[data-ods="datepicker"]');
    });

    it('should accept the separator of the formatter and block the one of the locale', async() => {
      await page.type(input, '25/-12/-2026');
      expect(await getInputValue(page)).toBe('25-12-2026');

      await page.keyboard.press('Tab');
      await waitForValue('25-12-2026');
    });

    it('should read the day before the month, as formatted', async() => {
      await page.type(input, '3-4-2026');
      await page.keyboard.press('Enter');
      await waitForValue('03-04-2026');
    });

    it('should format again a text that stands for the selected date', async() => {
      await page.type(input, '25-12-2026');
      await page.keyboard.press('Tab');
      await page.click(input, { count: 3 });
      await page.type(input, '25-12-26');
      expect(await getInputValue(page)).toBe('25-12-26');

      await page.keyboard.press('Tab');
      await waitForValue('25-12-2026');
    });

    // The button was removed, and the focus lost, when the input was emptied for a render on blur.
    it('should keep the focus on the clear button reached from the input', async() => {
      await page.type(input, '25-12-2026');
      const clearButton = await getClearButton(page);
      await page.keyboard.press('Tab');
      await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 100)));

      expect(await clearButton?.evaluate((el) => el === document.activeElement)).toBe(true);
    });

    it('should clear the date', async() => {
      await page.type(input, '25-12-2026');
      await page.keyboard.press('Tab');
      await waitForValue('25-12-2026');
      await (await getClearButton(page))?.click();
      await waitForValue('');
      await page.keyboard.press('Tab');
      await waitForValue('');
    });
  });

  describe('clearable', () => {
    describe('uncontrolled', () => {
      beforeEach(async() => {
        await gotoStory(page, 'behavior/clearable');
        await page.waitForSelector('[data-ods="datepicker"]');
      });

      it('should clear the input value', async() => {
        const clearButton = await getClearButton(page);

        await clearButton?.click();

        expect(await getInputValue(page)).toBe('');
      });
    });

    describe('controlled', () => {
      beforeEach(async() => {
        await gotoStory(page, 'behavior/clearable-controlled');
        await page.waitForSelector('[data-ods="datepicker"]');
      });

      it('should clear the input value', async() => {
        const clearButton = await getClearButton(page);

        await clearButton?.click();

        expect(await getInputValue(page)).toBe('');
      });
    });
  });
});
