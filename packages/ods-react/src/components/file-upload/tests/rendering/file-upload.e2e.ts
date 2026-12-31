import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('FileUpload rendering', () => {
  it('should render the web component', async() => {
    await gotoStory(page, 'rendering/render');

    expect(await page.waitForSelector('[data-testid="render"]')).not.toBeNull();
    expect(await page.waitForSelector('[data-ods="file-upload"]')).not.toBeNull();
    expect(await page.waitForSelector('[data-ods="file-upload-item"]')).not.toBeNull();
    expect(await page.waitForSelector('[data-ods="file-upload-list"]')).not.toBeNull();
  });

  it('should show the drag-over border token while dragging a file in a dark theme', async() => {
    await gotoStory(page, 'rendering/render');
    await page.addStyleTag({ path: require.resolve('@ovhcloud/ods-themes/aluminium-dark/css') });
    await page.addStyleTag({ content: ':root { --ods-semantic-color-border-drag-over: rgb(12, 34, 56); }' });

    const dropzoneSelector = '[data-scope="file-upload"][data-part="dropzone"]';
    const zoneSelector = `${dropzoneSelector} > div > div`;
    const expectedBorder = 'rgb(12, 34, 56)';
    const initialBorder = await page.$eval(zoneSelector, (el: Element) => getComputedStyle(el).borderTopColor);

    await page.$eval(dropzoneSelector, (el: Element) => {
      const transfer = new DataTransfer();
      transfer.items.add(new File(['content'], 'file.txt', { type: 'text/plain' }));
      el.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: transfer }));
      el.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: transfer }));
    });

    await page.waitForFunction((selector, color) => {
      const zone = document.querySelector(selector);
      return zone !== null && getComputedStyle(zone).borderTopColor === color;
    }, {}, zoneSelector, expectedBorder);

    const draggingBorder = await page.$eval(zoneSelector, (el: Element) => getComputedStyle(el).borderTopColor);

    expect(initialBorder).not.toBe(expectedBorder);
    expect(draggingBorder).toBe(expectedBorder);
  });

  describe('error hover', () => {
    const getErrorInks = (): Promise<string[]> => page.$$eval(
      '[data-testid="error-hover"] [data-part="item-name"], [data-testid="error-hover"] [role="alert"]',
      (elements) => elements.map((el) => getComputedStyle(el).color),
    );

    beforeEach(async() => {
      await gotoStory(page, 'rendering/error-hover');
      await page.waitForSelector('[data-testid="error-hover"]');
    });

    it('should draw the error name and message with content-critical at rest', async() => {
      expect(await getErrorInks()).toEqual(['rgb(4, 5, 6)', 'rgb(4, 5, 6)']);
    });

    it('should draw them with the hover ink when the row is hovered', async() => {
      await page.hover('[data-testid="error-hover"] [data-part="item-name"]');

      expect(await getErrorInks()).toEqual(['rgb(1, 2, 3)', 'rgb(1, 2, 3)']);
    });

    it('should keep content-critical while the delete button is hovered', async() => {
      await page.hover('[data-testid="error-hover"] [data-part="item-delete-trigger"]');

      expect(await getErrorInks()).toEqual(['rgb(4, 5, 6)', 'rgb(4, 5, 6)']);
    });
  });

  describe('in a scroll container', () => {
    it('should not let the hidden input extend the document', async() => {
      await gotoStory(page, 'rendering/in-scroll-container');
      await page.waitForSelector('[data-ods="file-upload"] input');

      const [scrollHeight, clientHeight] = await page.evaluate(() => [
        document.documentElement.scrollHeight,
        document.documentElement.clientHeight,
      ]);

      expect(scrollHeight).toBe(clientHeight);
    });
  });
});
