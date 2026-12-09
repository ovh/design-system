import 'jest-puppeteer';
import { type SerializedAXNode } from 'puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

async function getTreeNode(): Promise<SerializedAXNode | null> {
  const tree = await page.waitForSelector('[role="tree"]');

  return page.accessibility.snapshot({ interestingOnly: false, root: tree! });
}

describe('TreeView accessibility', () => {
  it('should be named by its aria-label, with no dangling aria-labelledby', async() => {
    await gotoStory(page, 'accessibility/aria-label');

    const labelledBy = await page.$eval('[role="tree"]', (element) => (element.getAttribute('aria-labelledby') || '').split(' ').filter(Boolean));

    expect((await getTreeNode())?.name).toBe('Project files');
    expect(await page.evaluate((ids) => ids.filter((id) => !document.getElementById(id)), labelledBy)).toEqual([]);
  });

  it('should be marked invalid by its aria-invalid', async() => {
    await gotoStory(page, 'accessibility/aria-invalid');

    expect((await getTreeNode())?.invalid).toBe('true');
  });

  it('should be named, described and marked invalid by its FormField', async() => {
    await gotoStory(page, 'accessibility/in-form-field');

    const tree = await getTreeNode();

    expect(tree?.name).toBe('Project files');
    expect(tree?.description).toBe('Pick the file to open. Select a file.');
    expect(tree?.invalid).toBe('true');
  });

  describe('axe', () => {
    it.each(['aria-invalid', 'aria-label', 'in-form-field'])('should have no WCAG 2.2 AA violation in the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
