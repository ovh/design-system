import axe from 'axe-core';
import { type Page } from 'puppeteer';

declare global {
  interface Window {
    __STORYBOOK_PREVIEW__?: { currentRender?: { phase?: string } },
    axe: typeof axe,
  }
}

async function waitForAnimations(page: Page): Promise<void> {
  await page.waitForFunction(() => document.getAnimations().every((animation) => (
    animation.playState !== 'running' || animation.effect?.getComputedTiming().iterations === Infinity
  )));
}

async function gotoStory(page: Page, story: string): Promise<void> {
  const uriPart = story.replace('/', '--');

  await page.goto(`http://localhost:3000/iframe.html?args=&id=tests-${uriPart}&viewMode=story`);

  // networkidle0 also works but costs about a second per story. The sb-show-main body class is no
  // signal: Storybook adds it before React mounts the story, which lags on a cold Vite server.
  await page.waitForFunction(() => document.body.classList.contains('sb-show-errordisplay')
    || ['completed', 'afterEach', 'finished'].includes(window.__STORYBOOK_PREVIEW__?.currentRender?.phase ?? ''));

  if (await page.$('body.sb-show-errordisplay')) {
    throw new Error(`The story ${story} did not render: ${await page.$eval('#error-message', (el) => el.textContent)}`);
  }

  // An opening overlay moves until its entry animation ends, and text metrics change once the
  // theme fonts have loaded.
  await waitForAnimations(page);
  await page.evaluate(async() => {
    await document.fonts.ready;
  });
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

/* Listed by tag: axe disables target-size by default, the wcag22aa tag runs it. */
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

/* A story is not a page: no main landmark, no h1, content outside landmarks. */
const AXE_PAGE_RULES = ['landmark-one-main', 'page-has-heading-one', 'region'];

/* The violations axe finds in the story, portals included, as "rule: target" lines, empty when
   there is none: the WCAG 2.2 A and AA rules and the best practices, minus the page rules.
   axe checks names, roles, ARIA and contrast, not the keyboard and focus behavior, which keep
   their own tests. `knownIssues` maps a rule to the elements an open issue makes it report:
   that rule skips them and their content, the other rules still check them. */
async function getA11yViolations(page: Page, { knownIssues = {} }: { knownIssues?: Record<string, string> } = {}): Promise<string[]> {
  // An empty page has no violation: a story that failed to render would pass.
  if (!await page.$('[data-ods]')) {
    throw new Error('No ODS component on the page: the story did not render.');
  }

  // A fading element has a lower contrast than its settled state.
  await waitForAnimations(page);

  if (!await page.evaluate(() => 'axe' in window)) {
    await page.evaluate(axe.source);
  }

  return page.evaluate(async(known: Record<string, string>, tags: string[], pageRules: string[]) => {
    const { violations } = await window.axe.run(document, {
      elementRef: true,
      rules: Object.fromEntries(pageRules.map((rule) => [rule, { enabled: false }])),
      runOnly: { type: 'tag', values: tags },
    });

    return violations.flatMap(({ id, nodes }) => nodes
      .filter(({ element }) => !(known[id] && element?.closest(known[id])))
      .map(({ target }) => `${id}: ${target.join(' ')}`));
  }, knownIssues, AXE_TAGS, AXE_PAGE_RULES);
}

export {
  getA11yViolations,
  getStatusStyle,
  getTokenColor,
  gotoStory,
  stubClipboardWrite,
};
