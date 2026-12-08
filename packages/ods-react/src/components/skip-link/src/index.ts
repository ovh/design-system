import { type SkipLinkProp, SkipLink as SkipLinkRoot } from './components/skip-link/SkipLink';
import { SkipLinkItem, type SkipLinkItemProp } from './components/skip-link-item/SkipLinkItem';

const SkipLink = Object.assign(SkipLinkRoot, {
  Item: SkipLinkItem,
});

export { SkipLink };
export { SkipLinkItem };
export type { SkipLinkProp, SkipLinkItemProp };
export { SKIP_LINK_I18N } from './constants/skip-link-i18n';
