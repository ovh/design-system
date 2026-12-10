import 'jest-puppeteer';
import { type ElementHandle, type Page } from 'puppeteer';
import { gotoStory } from '../../../../helpers/test';

async function getOptions(page: Page): Promise<ElementHandle[]> {
  return page.$$('[data-ods="command-option"]');
}

async function getHighlightedOptionId(page: Page): Promise<string | null> {
  const el = await page.$('[data-ods="command-option"][aria-selected="true"]');
  if (!el) {
    return null;
  }
  return el.evaluate((node: Element) => node.id);
}

async function clickFilter(page: Page): Promise<void> {
  await page.click('[data-ods="command-filter"]');
}

async function typeInFilter(page: Page, text: string): Promise<void> {
  await page.click('[data-ods="command-filter"]');
  await page.type('[data-ods="command-filter"]', text);
}

async function getHighlightedIndex(page: Page): Promise<number> {
  return page.$$eval('[data-ods="command-option"]', (els) => els.findIndex((el) => el.getAttribute('aria-selected') === 'true'));
}

// The first option cut by the bottom of the scrolled list, and the middle of its visible slice.
async function getClippedOption(page: Page): Promise<{ index: number, x: number, y: number }> {
  return page.evaluate(() => {
    const listBottom = document.querySelector('[data-ods="command-list"]')!.parentElement!.getBoundingClientRect().bottom;
    const options = Array.from(document.querySelectorAll('[data-ods="command-option"]'));
    const index = options.findIndex((el) => el.getBoundingClientRect().bottom > listBottom);
    const { left, top } = options[index].getBoundingClientRect();
    return { index, x: left + 20, y: (top + listBottom) / 2 };
  });
}

async function getListScrollTop(page: Page): Promise<number> {
  return page.$eval('[data-ods="command-list"]', (el) => el.parentElement!.scrollTop);
}

async function nextFrame(page: Page): Promise<void> {
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
}

// Waits until the highlight is on the option at this index: each key press or hover is handled
// asynchronously, so a press sent before the previous one is applied would start from a stale option.
async function waitForHighlightedIndex(page: Page, index: number): Promise<void> {
  await page.waitForFunction(
    (idx) => Array.from(document.querySelectorAll('[data-ods="command-option"]'))
      .findIndex((el) => el.getAttribute('aria-selected') === 'true') === idx,
    {},
    index,
  );
}

async function getSelectedValue(page: Page): Promise<string> {
  return page.$eval('[data-testid="selected-value"]', (el) => el.textContent || '');
}

describe('Command behaviour', () => {
  describe('keyboard navigation', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/keyboard-navigation');
      await page.waitForSelector('[data-ods="command-content"]');
      await page.waitForSelector('[data-ods="command-option"][aria-selected="true"]');
    });

    it('should highlight the first option by default', async() => {
      expect(await getHighlightedOptionId(page)).toBe('opt-new-file');
    });

    it('should highlight the next option on ArrowDown', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');

      expect(await getHighlightedOptionId(page)).toBe('opt-open-file');
    });

    it('should highlight the previous option on ArrowUp', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowUp');

      expect(await getHighlightedOptionId(page)).toBe('opt-open-file');
    });

    it('should not go past the last option with repeated ArrowDown', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');

      expect(await getHighlightedOptionId(page)).toBe('opt-save-file');
    });

    it('should not go past the first option with repeated ArrowUp', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowUp');
      await page.keyboard.press('ArrowUp');

      expect(await getHighlightedOptionId(page)).toBe('opt-new-file');
    });

    it('should reserve Home and End for the input caret', async() => {
      await typeInFilter(page, 'file');
      await page.keyboard.press('Home');

      const caret = await page.$eval('[data-ods="command-filter"]', (el) => (el as HTMLInputElement).selectionStart);

      expect(caret).toBe(0);
    });
  });

  describe('on select', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/on-select');
      await page.waitForSelector('[data-ods="command-content"]');
      await page.waitForSelector('[data-ods="command-option"][aria-selected="true"]');
    });

    it('should call onSelect when an option is clicked', async() => {
      await page.click('#opt-open-file');

      expect(await getSelectedValue(page)).toBe('opt-open-file');
    });

    it('should call onSelect for the highlighted option on Enter', async() => {
      await clickFilter(page);
      await page.keyboard.press('Enter');

      expect(await getSelectedValue(page)).toBe('opt-new-file');
    });

    it('should call onSelect for a navigated option on Enter', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');

      expect(await getSelectedValue(page)).toBe('opt-save-file');
    });

    it('should update highlight when hovering over an option', async() => {
      await page.hover('#opt-save-file');

      expect(await getHighlightedOptionId(page)).toBe('opt-save-file');
    });
  });

  describe('consumer onKeyDown', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/consumer-key-down');
      await page.waitForSelector('[data-ods="command-content"]');
      await page.waitForSelector('[data-ods="command-option"][aria-selected="true"]');
    });

    it('should keep keyboard navigation working and still call the consumer handler', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');

      expect(await getHighlightedOptionId(page)).toBe('opt-open-file');
      expect(await page.$eval('[data-testid="last-key"]', (el) => el.textContent)).toBe('ArrowDown');
    });
  });

  describe('filter', () => {
    describe('built-in', () => {
      beforeEach(async() => {
        await gotoStory(page, 'behavior/filter');
        await page.waitForSelector('[data-ods="command-content"]');
      });

      it('should show all options initially', async() => {
        expect((await getOptions(page)).length).toBe(3);
      });

      it('should hide non-matching options when typing in the filter', async() => {
        await typeInFilter(page, 'file');

        expect((await getOptions(page)).length).toBe(2);
      });

      it('should show the empty state when no options match', async() => {
        await typeInFilter(page, 'zzz');

        expect((await getOptions(page)).length).toBe(0);
        expect(await page.waitForSelector('[data-ods="command-empty"]')).not.toBeNull();
      });

      it('should filter case-insensitively', async() => {
        await typeInFilter(page, 'COPY');

        expect((await getOptions(page)).length).toBe(1);
      });

      it('should update the highlighted option to the first visible one after filtering', async() => {
        await typeInFilter(page, 'save');
        await page.waitForSelector('[data-ods="command-option"][aria-selected="true"]');

        expect(await getHighlightedOptionId(page)).toBe('opt-save-file');
      });
    });

    describe('controlled', () => {
      beforeEach(async() => {
        await gotoStory(page, 'behavior/controlled-filter');
        await page.waitForSelector('[data-ods="command-content"]');
      });

      it('should show all options initially', async() => {
        expect((await getOptions(page)).length).toBe(4);
      });

      it('should filter options based on external value', async() => {
        await typeInFilter(page, 'file');

        expect((await getOptions(page)).length).toBe(2);
      });

      it('should show the empty state when no options match the controlled filter', async() => {
        await typeInFilter(page, 'zzz');

        expect((await getOptions(page)).length).toBe(0);
        expect(await page.waitForSelector('[data-ods="command-empty"]')).not.toBeNull();
      });
    });
  });

  describe('disabled option', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/disabled-option');
      await page.waitForSelector('[data-ods="command-content"]');
    });

    it('should not call onSelect when a disabled option is clicked', async() => {
      await page.click('#opt-disabled');

      expect(await getSelectedValue(page)).toBe('');
    });

    it('should not highlight a disabled option via keyboard', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');

      expect(await getHighlightedOptionId(page)).toBe('opt-enabled');
    });

    it('should call onSelect for the enabled option', async() => {
      await page.click('#opt-enabled');

      expect(await getSelectedValue(page)).toBe('enabled');
    });

    it('should not show the empty state when only a disabled option matches the filter', async() => {
      await typeInFilter(page, 'disabled');
      await page.waitForFunction(() => document.querySelectorAll('[data-ods="command-option"]').length === 1);

      expect(await page.$('[data-ods="command-empty"]')).toBeNull();
    });
  });

  describe('open / close', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/open-close');
      await page.waitForSelector('[data-ods="command-trigger"]');
    });

    it('should not render content when closed', async() => {
      const isContentHidden = await page.$eval('[data-ods="command-content"]',
        (el) => getComputedStyle(el).display === 'none',
      );

      expect(isContentHidden).toBe(true);
    });

    it('should open when the trigger is clicked', async() => {
      await page.click('[data-ods="command-trigger"]');

      expect(await page.waitForSelector('[data-ods="command-content"]', { visible: true })).not.toBeNull();
    });

    it('should close on Escape key', async() => {
      await page.click('[data-ods="command-trigger"]');
      await page.waitForSelector('[data-ods="command-content"]', { visible: true });
      await page.click('[data-ods="command-filter"]');

      await page.keyboard.press('Escape');
      await page.waitForSelector('[data-ods="command-content"]', { hidden: true });

      const isContentHidden = await page.$eval('[data-ods="command-content"]',
        (el) => getComputedStyle(el).display === 'none',
      );

      expect(isContentHidden).toBe(true);
    });

    it('should re-open after being closed', async() => {
      await page.click('[data-ods="command-trigger"]');
      await page.waitForSelector('[data-ods="command-content"]', { visible: true });
      // Escape is only handled once the dialog has settled (autofocus reached the filter)
      await page.waitForFunction(() => document.activeElement?.getAttribute('data-ods') === 'command-filter');
      await page.keyboard.press('Escape');
      await page.waitForSelector('[data-ods="command-content"]', { hidden: true });

      await page.click('[data-ods="command-trigger"]');

      expect(await page.waitForSelector('[data-ods="command-content"]', { visible: true })).not.toBeNull();
    });

    it('should reset filter when closed and reopened', async() => {
      await page.click('[data-ods="command-trigger"]');
      await page.waitForSelector('[data-ods="command-content"]', { visible: true });
      await typeInFilter(page, 'file');

      await page.keyboard.press('Escape');
      await page.waitForSelector('[data-ods="command-content"]', { hidden: true });

      await page.click('[data-ods="command-trigger"]');
      await page.waitForSelector('[data-ods="command-content"]', { visible: true });

      const filterValue = await page.$eval('[data-ods="command-filter"]', (el) => (el as HTMLInputElement).value);

      expect(filterValue).toBe('');
    });
  });

  describe('groups', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/groups');
      await page.waitForSelector('[data-ods="command-content"]');
      await page.waitForSelector('[data-ods="command-option"][aria-selected="true"]');
    });

    it('should select an option from a group via click', async() => {
      await page.click('#opt-copy');

      expect(await getSelectedValue(page)).toBe('copy');
    });

    it('should navigate across groups with ArrowDown', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');

      expect(await getHighlightedOptionId(page)).toBe('opt-paste');
    });

    it('should select an option from a different group via keyboard', async() => {
      await clickFilter(page);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');

      expect(await getSelectedValue(page)).toBe('paste');
    });

    it('should filter options within groups', async() => {
      await typeInFilter(page, 'file');

      const options = await getOptions(page);

      expect(options.length).toBe(2);
    });

    it('should hide a group when all its options are filtered out', async() => {
      await typeInFilter(page, 'copy');

      const options = await getOptions(page);

      expect(options.length).toBe(1);
      expect(await getHighlightedOptionId(page)).toBe('opt-copy');
    });
  });

  describe('scrolling', () => {
    beforeEach(async() => {
      await gotoStory(page, 'behavior/many-options');
      await page.waitForSelector('[data-ods="command-option"][aria-selected="true"]');
      // The cases need a list that scrolls, so wait for its styles.
      await page.waitForFunction(() => {
        const list = document.querySelector('[data-ods="command-list"]')!.parentElement!;
        return list.scrollHeight > list.clientHeight;
      });
      await clickFilter(page);
    });

    it('should not scroll the list when hovering a partly visible option', async() => {
      const scrollTop = await getListScrollTop(page);
      const { index, x, y } = await getClippedOption(page);

      await page.mouse.move(x, y);
      await nextFrame(page);

      expect(await getHighlightedIndex(page)).toBe(index);
      expect(await getListScrollTop(page)).toBe(scrollTop);
    });

    it('should scroll a hovered option into view once reached back by keyboard', async() => {
      const { index, x, y } = await getClippedOption(page);

      // The pointer stays still on the partly visible option from here on.
      await page.mouse.move(x, y);
      await waitForHighlightedIndex(page, index);
      await page.keyboard.press('ArrowUp');
      await waitForHighlightedIndex(page, index - 1);
      await page.keyboard.press('ArrowDown');
      await waitForHighlightedIndex(page, index);
      await nextFrame(page);

      expect(await getHighlightedIndex(page)).toBe(index);
      const { bottom, listBottom } = await page.evaluate((idx) => ({
        bottom: document.querySelectorAll('[data-ods="command-option"]')[idx].getBoundingClientRect().bottom,
        listBottom: document.querySelector('[data-ods="command-list"]')!.parentElement!.getBoundingClientRect().bottom,
      }), index);
      expect(bottom).toBeLessThanOrEqual(listBottom);
    });

    it('should keep the keyboard highlight when the list scrolls under a resting pointer', async() => {
      const { index } = await getClippedOption(page);
      const { x, y } = await page.$eval('[data-ods="command-option"]', (el) => {
        const { left, top, height } = el.getBoundingClientRect();
        return { x: left + 20, y: top + height / 2 };
      });

      await page.mouse.move(x, y);
      // Past the clipped option, so that the list scrolls under the pointer.
      await Array.from({ length: index + 3 }).reduce<Promise<void>>(
        (previous) => previous.then(async() => {
          await page.keyboard.press('ArrowDown');
          await nextFrame(page);
        }),
        Promise.resolve(),
      );

      expect(await getHighlightedIndex(page)).toBe(index + 3);
    });
  });
});
