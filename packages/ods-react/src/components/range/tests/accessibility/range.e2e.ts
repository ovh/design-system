import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('Range accessibility', () => {
  it.each([
    ['disabled', 'true'],
    ['disabled-with-ticks', 'true'],
    ['enabled', null],
  ])('should set role="group" and the matching aria-disabled in the %s story', async(story, ariaDisabled) => {
    await gotoStory(page, `accessibility/${story}`);

    const group = await page.waitForSelector('[data-ods="range"]');

    expect(await group?.evaluate((element) => [element.getAttribute('role'), element.getAttribute('aria-disabled')])).toEqual(['group', ariaDisabled]);
  });

  describe('axe', () => {
    it.each([
      'disabled',
      'disabled-with-ticks',
      'dual-with-sub-label',
      'enabled',
      'invalid',
      'ticks-labels',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="range"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
