import 'jest-puppeteer';
import { type SerializedAXNode } from 'puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

// A snapshot rooted on the table element comes back with every node as "none": take the whole page.
async function getTableNodes(): Promise<SerializedAXNode[]> {
  await page.waitForSelector('table');
  const flatten = (node?: SerializedAXNode | null): SerializedAXNode[] => node ? [node, ...(node.children ?? []).flatMap(flatten)] : [];

  return flatten(await page.accessibility.snapshot({ interestingOnly: false }));
}

function getNames(nodes: SerializedAXNode[], role: string): string[] {
  return nodes.filter((node) => node.role === role).map(({ name }) => name ?? '');
}

describe('DataTable accessibility', () => {
  it('should name the selection checkboxes and their column', async() => {
    await gotoStory(page, 'accessibility/multiple-selection');

    const nodes = await getTableNodes();

    expect(getNames(nodes, 'checkbox')).toEqual(['Select all rows', 'Select row', 'Select row', 'Select row']);
    expect(getNames(nodes, 'columnheader')[0]).toBe('Select all rows');
  });

  it('should name the selection radios and their column', async() => {
    await gotoStory(page, 'accessibility/single-selection');

    const nodes = await getTableNodes();

    expect(getNames(nodes, 'radio')).toEqual(['Select row', 'Select row', 'Select row']);
    expect(getNames(nodes, 'columnheader')[0]).toBe('Selection');
  });

  it('should translate the names of the selection checkboxes', async() => {
    await gotoStory(page, 'accessibility/multiple-selection-french');

    const nodes = await getTableNodes();

    expect(getNames(nodes, 'checkbox')).toEqual(['Sélectionner toutes les lignes', 'Sélectionner la ligne', 'Sélectionner la ligne', 'Sélectionner la ligne']);
  });

  it('should reword the selection names with the i18n prop', async() => {
    await gotoStory(page, 'accessibility/multiple-selection-custom-labels');
    const multiple = await getTableNodes();

    expect(getNames(multiple, 'checkbox')).toEqual(['Select every member', 'Select this member', 'Select this member', 'Select this member']);

    await gotoStory(page, 'accessibility/single-selection-custom-labels');
    const single = await getTableNodes();

    expect(getNames(single, 'radio')).toEqual(['Pick this member', 'Pick this member', 'Pick this member']);
    expect(getNames(single, 'columnheader')[0]).toBe('Pick');
  });

  describe('axe', () => {
    it.each([
      'default',
      'empty',
      'loading',
      'multiple-selection',
      'single-selection',
      'sorting',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="data-table"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
