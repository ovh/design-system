import { SkipLink, SkipLinkItem } from '.';

export default {
  component: SkipLink,
  title: 'SkipLink dev',
};

export const Default = () => (
  <>
    <SkipLink>
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
    </SkipLink>

    <header style={{ borderBottom: '1px solid', padding: '16px' }}>
      Header, <button>first header button</button>
    </header>

    <main id="main" style={{ padding: '16px' }}>
      Main content, <button>first content button</button>
    </main>
  </>
);

export const Multiple = () => (
  <>
    <SkipLink>
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
      <SkipLinkItem href="#menu">Skip to menu</SkipLinkItem>
      <SkipLinkItem href="#search">Skip to search</SkipLinkItem>
      <SkipLinkItem href="#footer">Skip to footer</SkipLinkItem>
    </SkipLink>

    <header style={{ borderBottom: '1px solid', padding: '16px' }}>
      <nav id="menu">
        Menu, <button>first menu button</button>
      </nav>

      <input
        aria-label="Search"
        id="search"
        type="search" />
    </header>

    <main id="main" style={{ height: '150vh', padding: '16px' }}>
      Main content, <button>first content button</button>
    </main>

    <footer id="footer" style={{ borderTop: '1px solid', padding: '16px' }}>
      Footer, <button>first footer button</button>
    </footer>
  </>
);
