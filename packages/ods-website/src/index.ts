import { RichTextEntry } from './components/rich-text';
import { type WebsiteEntry } from './constants/entry';

export { type WebsiteEntry, type WebsiteKind, type WebsiteMetadata, type WebsiteVariant } from './constants/entry';
export { WEBSITE_TAG, WEBSITE_TAGS, type WebsiteTag } from './constants/tag';
export { RichText, type RichTextProp } from './components/rich-text';

/** Every website component and recipe, keyed by its reactTag. Filled by the entries added to the package. */
export const WEBSITE_ENTRIES: Record<string, WebsiteEntry> = {
  RichText: RichTextEntry,
};
