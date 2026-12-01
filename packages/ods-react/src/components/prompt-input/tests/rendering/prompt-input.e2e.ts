import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('Menu rendering', () => {
});

describe('Send button disabled state', () => {
  it('should be disabled if no text and no files', async() => {
    await gotoStory(page, 'rendering/send-button-disabled-no-text-no-file');

    const sendButton = await page.waitForSelector('[data-ods="prompt-input-send-button"]');
    expect(await sendButton?.evaluate((el) => el.hasAttribute('disabled'))).toBe(true);
  });

  it('should be enabled if text and no file', async() => {
    await gotoStory(page, 'rendering/send-button-enabled-with-text');

    const sendButton = await page.waitForSelector('[data-ods="prompt-input-send-button"]');
    expect(await sendButton?.evaluate((el) => el.hasAttribute('disabled'))).toBe(false);
  });

  it('should be enabled if file and no text', async() => {
    await gotoStory(page, 'rendering/send-button-enabled-with-file');

    const sendButton = await page.waitForSelector('[data-ods="prompt-input-send-button"]');
    expect(await sendButton?.evaluate((el) => el.hasAttribute('disabled'))).toBe(false);
  });

  it('should be enabled if file and text', async() => {
    await gotoStory(page, 'rendering/send-button-enabled-with-text-and-file');

    const sendButton = await page.waitForSelector('[data-ods="prompt-input-send-button"]');
    expect(await sendButton?.evaluate((el) => el.hasAttribute('disabled'))).toBe(false);
  });
});
