import 'jest-puppeteer';
import { type CDPSession, type Page } from 'puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

async function getVisibleLabel(page: Page, part: string): Promise<string | null> {
  return page.$$eval(`[data-part="${part}"]`, (els) => els.find((el) => !el.closest('[hidden]'))?.getAttribute('aria-label') ?? null);
}

async function getVisibleGrid(page: Page): Promise<{ name: string | null | undefined, roleDescription: string | null }> {
  return page.$$eval('[role="grid"]', (grids) => {
    const grid = grids.find((el) => !el.closest('[hidden]'))!;
    return {
      name: document.getElementById(grid.getAttribute('aria-labelledby') ?? '')?.textContent,
      roleDescription: grid.getAttribute('aria-roledescription'),
    };
  });
}

describe('Datepicker accessibility', () => {
  describe('axe', () => {
    it.each([
      'clearable',
      'date-format',
      'disabled',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="datepicker"]');

      expect(await getA11yViolations(page)).toEqual([]);
    });

    // The days of the next and previous months stay selectable but are drawn at the disabled
    // opacity, under the contrast a text needs: a design decision, left out until it is made.
    it.each([
      'browser-language',
      'french',
      'overridden-label',
      'regional-locale',
    ])('should have no violation on the %s story', async(story) => {
      await gotoStory(page, `accessibility/${story}`);
      await page.waitForSelector('[data-ods="datepicker-content"]', { visible: true });

      expect(await getA11yViolations(page, { knownIssues: { 'color-contrast': '[data-part="table-cell-trigger"][data-outside-range]' } })).toEqual([]);
    });
  });

  describe('locale', () => {
    beforeEach(async() => {
      await gotoStory(page, 'accessibility/french');
      await page.waitForSelector('[role="grid"]');
    });

    it('should translate the calendar and its controls', async() => {
      expect(await page.$eval('[data-part="content"]', (el) => [el.getAttribute('aria-label'), el.getAttribute('aria-roledescription')])).toEqual(['Calendrier', 'Sélecteur de date']);
      expect(await getVisibleLabel(page, 'prev-trigger')).toBe('Mois précédent');
      expect(await getVisibleLabel(page, 'view-trigger')).toBe('Choisir un mois');
      expect(await getVisibleLabel(page, 'next-trigger')).toBe('Mois suivant');
      expect(await getVisibleLabel(page, 'trigger')).toBe('Fermer le calendrier');
    });

    it('should name the day grid after the displayed month', async() => {
      expect(await getVisibleGrid(page)).toEqual({ name: 'septembre 2026', roleDescription: 'Calendrier du mois' });
    });

    it('should name a day by its date, and say when it is not available', async() => {
      const labels = await page.$$eval('[data-part="table-cell-trigger"]', (els) => els
        .filter((el) => ['15', '16'].includes(el.textContent ?? '') && !el.closest('[hidden]'))
        .map((el) => el.getAttribute('aria-label')));

      expect(labels).toEqual(['mardi 15 septembre 2026', 'mercredi 16 septembre 2026, Non disponible']);
    });

    it('should translate the month and year views', async() => {
      await page.click('[data-part="view"]:not([hidden]) [data-part="view-trigger"]');
      await page.waitForFunction(() => document.querySelector('[data-part="view"]:not([hidden]) [role="grid"]')?.getAttribute('aria-roledescription') === 'Mois');

      expect(await getVisibleGrid(page)).toEqual({ name: '2026', roleDescription: 'Mois' });
      expect(await getVisibleLabel(page, 'prev-trigger')).toBe('Année précédente');

      await page.click('[data-part="view"]:not([hidden]) [data-part="view-trigger"]');
      await page.waitForFunction(() => document.querySelector('[data-part="view"]:not([hidden]) [role="grid"]')?.getAttribute('aria-roledescription') === 'Années');

      expect(await getVisibleGrid(page)).toEqual({ name: '2020 - 2029', roleDescription: 'Années' });
      expect(await getVisibleLabel(page, 'next-trigger')).toBe('Décennie suivante');
    });
  });

  describe('without locale', () => {
    let client: CDPSession;

    // acceptLanguage sets navigator.language, which the translations read; a locale override only reaches Intl.
    // Neither French nor English, so that the test fails on any host when the emulation has no effect.
    beforeEach(async() => {
      client = await page.createCDPSession();
      await client.send('Emulation.setUserAgentOverride', { acceptLanguage: 'it-IT', userAgent: await browser.userAgent() });
      await gotoStory(page, 'accessibility/browser-language');
      await page.waitForSelector('[role="grid"]');
    });

    afterEach(async() => {
      await client.detach();
    });

    it('should show the dates and the controls in the browser language', async() => {
      expect(await getVisibleGrid(page)).toEqual({ name: 'settembre 2026', roleDescription: 'Calendario mensile' });
      expect(await getVisibleLabel(page, 'prev-trigger')).toBe('Mese precedente');
      expect(await page.$eval('[data-part="input"]', (el) => (el as HTMLInputElement).value)).toBe('15/09/2026');
    });
  });

  it('should translate a regional locale in its language', async() => {
    await gotoStory(page, 'accessibility/regional-locale');
    await page.waitForSelector('[role="grid"]');

    expect(await page.$eval('[data-part="content"]', (el) => el.getAttribute('aria-label'))).toBe('Kalender');
    expect(await getVisibleLabel(page, 'prev-trigger')).toBe('Vorheriger Monat');
    expect(await getVisibleGrid(page)).toEqual({ name: 'September 2026', roleDescription: 'Monatskalender' });
  });

  it('should apply the i18n override', async() => {
    await gotoStory(page, 'accessibility/overridden-label');
    await page.waitForSelector('[role="grid"]');

    expect(await getVisibleLabel(page, 'next-trigger')).toBe('Go to next month');
    expect(await getVisibleLabel(page, 'prev-trigger')).toBe('Mois précédent');
  });
});
