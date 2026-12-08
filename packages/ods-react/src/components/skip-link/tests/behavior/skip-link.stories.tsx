import { SkipLink, SkipLinkItem } from '../../src';

export default {
  component: SkipLink,
  title: 'Tests behavior',
};

export const Scroll = () => (
  <>
    <SkipLink>
      <SkipLinkItem
        data-testid="to-tall-region"
        href="#tall-region">
        Tall region
      </SkipLinkItem>
    </SkipLink>

    <div style={{ height: '900px' }} />

    <main
      id="tall-region"
      style={{ height: '300vh' }}>
      Tall region
    </main>
  </>
);

export const Targets = () => (
  <>
    <SkipLink>
      <SkipLinkItem
        data-testid="to-region"
        href="#region">
        Region
      </SkipLinkItem>

      <SkipLinkItem
        data-testid="to-focusable-region"
        href="#focusable-region">
        Focusable region
      </SkipLinkItem>

      <SkipLinkItem
        data-testid="to-input"
        href="#input">
        Input
      </SkipLinkItem>

      <SkipLinkItem
        data-testid="to-missing"
        href="#missing">
        Missing
      </SkipLinkItem>

      <SkipLinkItem
        data-testid="prevented"
        href="#region"
        onClick={ (event) => event.preventDefault() }>
        Prevented
      </SkipLinkItem>
    </SkipLink>

    <main id="region">
      Region <button data-testid="in-region">Button</button>
    </main>

    <section
      id="focusable-region"
      tabIndex={ -1 }>
      Focusable region <button>Button</button>
    </section>

    <input
      aria-label="Input"
      id="input" />
  </>
);
