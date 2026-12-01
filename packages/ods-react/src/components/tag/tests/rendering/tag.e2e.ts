import 'jest-puppeteer';
import { getStatusStyle, gotoStory } from '../../../../helpers/test';
import { TAG_STATUSES } from '../../src/constants/tag-status';

describe('Tag rendering', () => {
  describe('sizes', () => {
    it('should respect increase order ( md < lg)', async() => {
      await gotoStory(page, 'rendering/sizes');

      const mdTag = await page.waitForSelector('[data-testid="size-md"]');
      const lgTag = await page.waitForSelector('[data-testid="size-lg"]');

      const mdHeight = await mdTag!.evaluate((el: Element) => el.getBoundingClientRect().height);
      const lgHeight = await lgTag!.evaluate((el: Element) => el.getBoundingClientRect().height);

      expect(mdHeight).toBeLessThan(lgHeight);
      expect(lgHeight).toBeGreaterThan(mdHeight);
    });
  });

  describe('statuses', () => {
    it('should style every status, unlike an unknown status', async() => {
      await gotoStory(page, 'rendering/statuses');

      const unknownStyle = await getStatusStyle(page, 'status-none');

      const styles = await Promise.all(TAG_STATUSES.map((status) => getStatusStyle(page, `status-${status}`)));
      const unstyledStatuses = TAG_STATUSES.filter((_, index) => styles[index] === unknownStyle);

      expect(unstyledStatuses).toEqual([]);
    });
  });
});
