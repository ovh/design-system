import 'jest-puppeteer';
import { getStatusStyle, gotoStory } from '../../../../helpers/test';
import { CARD_STATUSES } from '../../src/constants/card-status';

describe('Card rendering', () => {
  describe('statuses', () => {
    it('should style every status, unlike an unknown status', async() => {
      await gotoStory(page, 'rendering/statuses');

      const unknownStyle = await getStatusStyle(page, 'status-none');

      const styles = await Promise.all(CARD_STATUSES.map((status) => getStatusStyle(page, `status-${status}`)));
      const unstyledStatuses = CARD_STATUSES.filter((_, index) => styles[index] === unknownStyle);

      expect(unstyledStatuses).toEqual([]);
    });

    it('should render neutral without status', async() => {
      await gotoStory(page, 'rendering/statuses');

      expect(await getStatusStyle(page, 'default')).toBe(await getStatusStyle(page, 'status-neutral'));
    });
  });
});
