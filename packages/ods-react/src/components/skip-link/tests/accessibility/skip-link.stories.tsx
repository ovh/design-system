import { SkipLink, SkipLinkItem } from '../../src';

export default {
  component: SkipLink,
  title: 'Tests accessibility',
};

export const Names = () => (
  <>
    <SkipLink
      data-testid="default"
      locale="fr">
      <SkipLinkItem href="#main">Aller au contenu</SkipLinkItem>
      <SkipLinkItem href="#footer">Aller au pied de page</SkipLinkItem>
    </SkipLink>

    <SkipLink
      aria-label="Custom"
      data-testid="aria-label">
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
    </SkipLink>

    <span id="skip-link-title">Own title</span>

    <SkipLink
      aria-labelledby="skip-link-title"
      data-testid="aria-labelledby">
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
    </SkipLink>

    <main id="main">Content</main>
    <footer id="footer">Footer</footer>
  </>
);
