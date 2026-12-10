import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

async function openByKeyboard(story: string): Promise<void> {
  await gotoStory(page, `accessibility/${story}`);
  await page.keyboard.press('Tab');
  await page.waitForSelector('[data-ods="tooltip-content"]', { visible: true });
}

describe('Tooltip accessibility', () => {
  it.each([
    'description',
    'description-with-content-id',
  ])('should describe the trigger by the content in the %s story', async(story) => {
    await openByKeyboard(story);

    const trigger = await page.$('[data-ods="tooltip-trigger"]');
    const node = await page.accessibility.snapshot({ interestingOnly: false, root: trigger! });

    expect(node?.description).toBe('Free above 50 €');
  });

  it('should keep the id given to the content', async() => {
    await openByKeyboard('description-with-content-id');

    const trigger = await page.$('[data-ods="tooltip-trigger"]');

    expect(await trigger!.evaluate((element) => element.getAttribute('aria-describedby'))).toBe('shipping-info');
  });

  describe('axe', () => {
    it.each([
      'description',
      'description-with-content-id',
    ])('should have no violation on the %s story', async(story) => {
      await openByKeyboard(story);

      expect(await getA11yViolations(page)).toEqual([]);
    });

    it('should have no violation on the icon-trigger story', async() => {
      await gotoStory(page, 'accessibility/icon-trigger');
      await page.waitForSelector('[data-ods="tooltip-content"]', { visible: true });

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
