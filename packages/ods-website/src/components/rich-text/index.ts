import { RichText, type RichTextProp } from './RichText';
import { type WebsiteEntry } from '../../constants/entry';
import { WEBSITE_TAG } from '../../constants/tag';

const RichTextEntry: WebsiteEntry<RichTextProp> = {
  Component: RichText,
  examples: {
    default: {
      html: '<p>A paragraph of text, with <strong>strong</strong> words and <a href="#example">a link</a>.</p><ul><li>First item</li><li>Second item</li></ul><p>A closing paragraph.</p>',
    },
  },
  metadata: {
    kind: 'component',
    name: 'Rich Text',
    reactTag: 'RichText',
    tags: [WEBSITE_TAG.content],
    variants: [],
  },
};

export { RichText, type RichTextProp, RichTextEntry };
