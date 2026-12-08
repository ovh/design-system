import { SkipLink, SkipLinkItem } from '../../src';

export default {
  component: SkipLink,
  title: 'Tests rendering',
};

export const customStyle = () => (
  <SkipLink style={{ height: '42px' }}>
    <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
  </SkipLink>
);

// Bootstrap's fixed header z-index.
export const fixedHeader = () => (
  <>
    <SkipLink data-testid="fixed-header">
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
    </SkipLink>

    <header style={{ position: 'fixed', inset: '0 0 auto', zIndex: 1030, height: '120px', background: 'white' }}>
      Header
    </header>

    <main id="main">Content</main>
  </>
);

export const render = () => (
  <>
    <SkipLink data-testid="render">
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
      <SkipLinkItem href="#footer">Skip to footer</SkipLinkItem>
    </SkipLink>

    <main id="main">Content</main>
    <footer id="footer">Footer</footer>
  </>
);
