import { RichTextEntry } from './components/rich-text';
import { type WebsiteEntry } from './constants/entry';
import { FaqEntry } from './recipes/faq';
import { HeroEntry } from './recipes/hero';
import { TextMediaEntry } from './recipes/text-media';

export { type WebsiteEntry, type WebsiteKind, type WebsiteMetadata, type WebsiteVariant } from './constants/entry';
export { WEBSITE_TAG, WEBSITE_TAGS, type WebsiteTag } from './constants/tag';
export { RichText, type RichTextProp } from './components/rich-text';
export { Faq, type FaqItem, type FaqProp, FaqEntry } from './recipes/faq';
export { Hero, type HeroProp, HeroEntry } from './recipes/hero';
export { TextMedia, type TextMediaProp, TextMediaEntry } from './recipes/text-media';
export { type DataAttributes, type WebsiteAction, type WebsiteMedia } from './constants/action';

/** Every website component and recipe, keyed by its reactTag. Filled by the entries added to the package. */
export const WEBSITE_ENTRIES: Record<string, WebsiteEntry> = {
  Faq: FaqEntry,
  Hero: HeroEntry,
  RichText: RichTextEntry,
  TextMedia: TextMediaEntry,
};
