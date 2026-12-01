import 'jest-puppeteer';
import { gotoStory } from '../../../../helpers/test';

describe('Table rendering', () => {
  describe('striped', () => {
    async function getRowsBackgroundColor(testId: string): Promise<[string, string]> {
      const table = await page.waitForSelector(`[data-testid="${testId}"]`);

      return await table!.evaluate((el) => {
        const cells = el.querySelectorAll('tbody tr td:first-of-type');

        return [
          getComputedStyle(cells[0]).backgroundColor,
          getComputedStyle(cells[1]).backgroundColor,
        ] as [string, string];
      });
    }

    it('should render rows with the same background when not striped', async() => {
      await gotoStory(page, 'rendering/not-striped');

      const [firstRowBackground, secondRowBackground] = await getRowsBackgroundColor('not-striped');

      expect(secondRowBackground).toBe(firstRowBackground);
    });

    it('should render alternate row backgrounds when striped', async() => {
      await gotoStory(page, 'rendering/striped');

      const [firstRowBackground, secondRowBackground] = await getRowsBackgroundColor('striped');

      expect(secondRowBackground).not.toBe(firstRowBackground);
    });
  });
});
