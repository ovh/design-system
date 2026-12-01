import { TextMedia, type TextMediaProp } from './TextMedia';
import { type WebsiteEntry } from '../../constants/entry';
import { WEBSITE_TAG } from '../../constants/tag';

// A neutral placeholder image, inline and without text, so that the examples need no file.
const PLACEHOLDER_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">'
  + '<rect width="640" height="400" fill="#e6faff"/>'
  + '<rect x="120" y="110" width="400" height="180" rx="16" fill="#ffffff" stroke="#0050d7" stroke-width="4"/>'
  + '<circle cx="230" cy="200" r="48" fill="#4bb2f6"/>'
  + '<rect x="310" y="170" width="170" height="16" rx="8" fill="#0050d7"/>'
  + '<rect x="310" y="202" width="120" height="16" rx="8" fill="#4bb2f6"/>'
  + '</svg>';
const PLACEHOLDER_SRC = `data:image/svg+xml,${encodeURIComponent(PLACEHOLDER_SVG)}`;

const TextMediaEntry: WebsiteEntry<TextMediaProp> = {
  Component: TextMedia,
  examples: {
    split: {
      badges: ['Push email', 'Multi-device', 'Real-time'],
      description: 'Your mail, contacts and calendar follow you to every device, without any manual refresh.',
      media: { alt: 'Diagram of a mailbox synchronised with three devices', src: PLACEHOLDER_SRC },
      primaryAction: { href: '#get-started', label: 'Get started' },
      secondaryAction: { href: '#learn-more', label: 'Learn more' },
      title: 'Keep every device in sync',
      variant: 'split',
    },
    stacked: {
      description: 'A short case study of the project, with the result it reached and the way it was built.',
      media: { alt: 'Abstract illustration of the project', src: PLACEHOLDER_SRC },
      mediaRatio: '16/9',
      title: 'A full-width visual, under the text',
      variant: 'stacked',
    },
  },
  metadata: {
    kind: 'recipe',
    name: 'Text Media',
    reactTag: 'TextMedia',
    tags: [WEBSITE_TAG.content, WEBSITE_TAG.media],
    variants: [
      {
        description: 'Text and media side by side, half each, stacked on mobile. Badges and up to two calls to action; mediaPosition flips the sides.',
        name: 'split',
        sourceIds: ['generic/TextMedia/Display1', 'webcloud/TextMedia/Display2', 'kimsufi/TextMedia/Display1'],
      },
      {
        description: 'A text block, then full-width rounded media. mediaPosition puts the media on top; mediaRatio can crop it to 16:9.',
        name: 'stacked',
        sourceIds: ['generic/TextMedia/Display3', 'baremetal/TextMedia/Display4'],
      },
    ],
  },
};

export { TextMedia, type TextMediaProp, TextMediaEntry };
