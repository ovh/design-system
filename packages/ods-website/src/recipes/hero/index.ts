import { Hero, type HeroProp } from './Hero';
import { type WebsiteEntry } from '../../constants/entry';
import { WEBSITE_TAG } from '../../constants/tag';

// A neutral placeholder image, inline and without text, so that the examples need no file.
const PLACEHOLDER_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">'
  + '<rect width="640" height="400" fill="#d9d9d9"/>'
  + '<rect x="150" y="120" width="340" height="160" rx="16" fill="#f5f5f5"/>'
  + '<rect x="190" y="160" width="260" height="16" rx="8" fill="#7d7d7d"/>'
  + '<rect x="190" y="192" width="180" height="16" rx="8" fill="#a6a6a6"/>'
  + '</svg>';
const PLACEHOLDER_SRC = `data:image/svg+xml,${encodeURIComponent(PLACEHOLDER_SVG)}`;

const HeroEntry: WebsiteEntry<HeroProp> = {
  Component: Hero,
  examples: {
    card: {
      badge: 'Case study',
      description: 'How the platform moved its catalogue to a single hosting plan, in three months.',
      descriptionPlacement: 'content',
      headingLevel: 2,
      media: { alt: 'Logo of the project', height: 400, src: PLACEHOLDER_SRC, width: 640 },
      title: 'Hosting for a growing online shop',
      variant: 'card',
    },
    search: {
      action: '/search',
      description: 'Find the domain name that fits your project, and register it in a few clicks.',
      headingLevel: 2,
      media: { alt: 'Illustration of a domain name', height: 400, src: PLACEHOLDER_SRC, width: 640 },
      searchLabel: 'Search for a domain name',
      searchPlaceholder: 'example.com',
      submitLabel: 'Search',
      title: 'Find your domain name',
      variant: 'search',
    },
    split: {
      description: 'Dedicated servers on bare metal, with the hardware you choose and an expert behind every order.',
      eyebrow: 'Infrastructure as a service',
      features: ['Dedicated hardware', 'Unlimited traffic', 'Backup included'],
      headingLevel: 2,
      media: { alt: 'Illustration of a dedicated server', height: 400, src: PLACEHOLDER_SRC, width: 640 },
      primaryAction: { href: '#order', label: 'Order a server' },
      secondaryAction: { href: '#learn-more', label: 'Learn more' },
      title: 'Choose the dedicated server that fits your applications',
      variant: 'split',
    },
  },
  metadata: {
    kind: 'recipe',
    name: 'Hero',
    reactTag: 'Hero',
    tags: [WEBSITE_TAG.header],
    variants: [
      {
        description: 'A brand band with the text on one side and the media on the other, the media first on mobile. An optional breadcrumb, eyebrow, feature checklist and up to two calls to action.',
        name: 'split',
        sourceIds: ['generic/Hero/Display1', 'webcloud/Hero/Display1', 'kimsufi/Hero/Display1', 'baremetal/Hero/Display1'],
      },
      {
        description: 'A solid rounded card with a pill badge, a title and the media. descriptionPlacement moves the description beside the media.',
        name: 'card',
        sourceIds: ['generic/Hero/Display2', 'baremetal/Hero/Display2'],
      },
      {
        description: 'A solid rounded card with a title, a description and the media, and a search form across its bottom edge that submits to a URL.',
        name: 'search',
        sourceIds: ['webcloud/Hero/Display2'],
      },
    ],
  },
};

export { Hero, type HeroProp, HeroEntry };
