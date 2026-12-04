import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('Popover rendering', () => {
  it('should open on top of the trigger by default', async() => {
    await gotoStory(page, 'rendering/default-position');

    const content = await page.waitForSelector('[data-testid="default-position"][data-placement]');

    expect(await content?.evaluate((el: Element) => el.getAttribute('data-placement'))).toBe('top');
  });
});
