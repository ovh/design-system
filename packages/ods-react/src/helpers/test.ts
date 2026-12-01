import { readFileSync } from 'fs';
import { type Page } from 'puppeteer';

async function gotoStory(page: Page, story: string): Promise<void> {
  const uriPart = story.replace('/', '--');

  // waitForNavigation after goto is a race: it waits for a navigation that may already
  // have happened, hanging 30s on slow machines. networkidle0 gives the same settling
  // deterministically.
  await page.goto(`http://localhost:3000/iframe.html?args=&id=tests-${uriPart}&viewMode=story`, { waitUntil: ['load', 'networkidle0'] });
}

/* Headless Chrome denies clipboard writes even with the permission granted, and the rejected
   promise fails the test. Call before gotoStory: the stub must be in place when the page loads. */
async function stubClipboardWrite(page: Page): Promise<void> {
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: (): Promise<void> => Promise.resolve() },
    });
  });
}

const STATUS_STYLE_PROPERTIES = ['background-color', 'border-color', 'color'];

async function getStatusStyle(page: Page, testId: string): Promise<string> {
  const element = await page.waitForSelector(`[data-testid="${testId}"]`);

  return element!.evaluate((el: Element, properties: string[]) => {
    const style = getComputedStyle(el);
    return properties.map((property) => style.getPropertyValue(property)).join(' | ');
  }, STATUS_STYLE_PROPERTIES);
}

/* The color a token resolves to, in the form getComputedStyle returns. */
async function getTokenColor(page: Page, token: string): Promise<string> {
  return page.evaluate((name: string) => {
    const probe = document.createElement('div');
    probe.style.backgroundColor = `var(${name})`;
    document.body.appendChild(probe);
    const color = getComputedStyle(probe).backgroundColor;
    probe.remove();
    return color;
  }, token);
}

const AXE_SOURCE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

/* The WCAG 2.2 AA violations axe finds in an element of the story, as "rule: target" lines, empty
   when there is none. axe checks names, roles, ARIA and contrast, not the keyboard and focus
   behavior, which keep their own tests. `exclude` leaves out the elements a known issue, tracked
   elsewhere, would report. */
async function getA11yViolations(page: Page, { exclude = [], selector = '#storybook-root' }: { exclude?: string[], selector?: string } = {}): Promise<string[]> {
  if (!await page.evaluate(() => 'axe' in window)) {
    await page.evaluate(AXE_SOURCE);
  }

  return page.evaluate(async(include: string, excluded: string[]) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- axe is injected at runtime
    const { violations } = await (window as any).axe.run({ exclude: excluded, include }, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- axe results are untyped here
    return violations.flatMap((violation: any) => violation.nodes.map((node: any) => `${violation.id}: ${node.target.join(' ')}`));
  }, selector, exclude);
}

export {
  getA11yViolations,
  getStatusStyle,
  getTokenColor,
  gotoStory,
  stubClipboardWrite,
};
