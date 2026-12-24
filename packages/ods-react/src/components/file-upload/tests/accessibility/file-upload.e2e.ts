import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('FileUpload accessibility', () => {
  // The dimmed texts of a disabled file are exempted from the WCAG 1.4.3 contrast by this state.
  it.each([
    ['default', false],
    ['disabled', true],
  ])('should expose the disabled state around the file in the %s story', async(story, isDisabled) => {
    await gotoStory(page, `accessibility/${story}`);

    const item = await page.waitForSelector('[data-ods="file-upload-item"]');

    expect(await item?.evaluate((element) => !!element.closest('[aria-disabled="true"]'))).toBe(isDisabled);
  });

  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'error',
      'uploading',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="file-upload"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
