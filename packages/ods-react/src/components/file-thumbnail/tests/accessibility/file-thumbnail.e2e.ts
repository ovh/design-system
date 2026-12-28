import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('FileThumbnail accessibility', () => {
  it.each([
    ['default', null],
    ['disabled', 'true'],
    ['read-only', null],
  ])('should set role="group" and the matching aria-disabled in the %s story', async(story, ariaDisabled) => {
    await gotoStory(page, `accessibility/${story}`);

    const group = await page.waitForSelector('[data-ods="file-thumbnail"]');

    expect(await group?.evaluate((element) => [element.getAttribute('role'), element.getAttribute('aria-disabled')])).toEqual(['group', ariaDisabled]);
  });

  describe('axe', () => {
    it.each([
      'default',
      'disabled',
      'error',
      'progress',
      'read-only',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="file-thumbnail"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
