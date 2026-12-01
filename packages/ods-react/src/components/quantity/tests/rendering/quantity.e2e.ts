import 'jest-puppeteer';
import { type ElementHandle, type Page } from 'puppeteer';
import { gotoStory } from '../../../../helpers/test';

async function getInput(page: Page): Promise<ElementHandle | null> {
  return page.$('[data-ods="quantity-input"]');
}

describe('Quantity rendering', () => {
  describe('input ID', () => {
    it('should be randomly generated if not set', async() => {
      await gotoStory(page, 'rendering/id-unset');
      await page.waitForSelector('[data-ods="quantity"]');

      const input = await getInput(page);

      expect(await input?.evaluate((el) => el.id)).toBeDefined();
    });

    it('should use the one set on the QuantityInput', async() => {
      await gotoStory(page, 'rendering/id-set');
      await page.waitForSelector('[data-ods="quantity"]');

      const input = await getInput(page);

      expect(await input?.evaluate((el) => el.id)).toBe('input-id');
    });

    it('should use the one from the the FormField', async() => {
      await gotoStory(page, 'rendering/id-form-field');
      await page.waitForSelector('[data-ods="quantity"]');

      const input = await getInput(page);

      expect(await input?.evaluate((el) => el.id)).toBe('form-field-id');
    });
  });
});
