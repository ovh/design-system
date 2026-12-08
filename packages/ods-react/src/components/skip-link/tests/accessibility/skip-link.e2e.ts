import 'jest-puppeteer';
import { getA11yViolations, gotoStory } from '../../../../helpers/test';

describe('SkipLink accessibility', () => {
  beforeEach(async() => {
    await gotoStory(page, 'accessibility/names');
    await page.waitForSelector('[data-testid="default"]');
  });

  it('should render its links as a list in a navigation', async() => {
    const structure = await page.$eval('[data-testid="default"]', (el) => ({
      links: el.querySelectorAll(':scope > ul > li > a').length,
      tagName: el.tagName,
    }));

    expect(structure).toEqual({ links: 2, tagName: 'NAV' });
  });

  it('should name the navigation in the skip link locale by default', async() => {
    expect(await page.$eval('[data-testid="default"]', (el) => el.getAttribute('aria-label'))).toBe('Accès rapide');
  });

  it('should keep the aria-label of the integrator', async() => {
    expect(await page.$eval('[data-testid="aria-label"]', (el) => el.getAttribute('aria-label'))).toBe('Custom');
  });

  it('should leave the name to the aria-labelledby of the integrator', async() => {
    expect(await page.$eval('[data-testid="aria-labelledby"]', (el) => ({
      label: el.getAttribute('aria-label'),
      labelledBy: el.getAttribute('aria-labelledby'),
    }))).toEqual({ label: null, labelledBy: 'skip-link-title' });
  });

  describe('axe', () => {
    it('should have no WCAG 2.2 AA violation', async() => {
      expect(await getA11yViolations(page)).toEqual([]);
    });

    it('should have no WCAG 2.2 AA violation while shown', async() => {
      await page.focus('[data-testid="default"] a');
      await page.waitForFunction(() => document.querySelector('[data-testid="default"]')!.getAnimations().length === 0);

      expect(await getA11yViolations(page)).toEqual([]);
    });
  });
});
