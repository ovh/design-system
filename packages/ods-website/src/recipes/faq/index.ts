import { Faq, type FaqItem, type FaqProp } from './Faq';
import { type WebsiteEntry } from '../../constants/entry';
import { WEBSITE_TAG } from '../../constants/tag';

const FaqEntry: WebsiteEntry<FaqProp> = {
  Component: Faq,
  examples: {
    framed: {
      items: [
        { answer: 'Getting started is easy: create an account and follow the guide.', id: 'start', question: 'How do I get started?' },
        { answer: 'We accept the major credit cards, PayPal and bank transfers.', id: 'payment', question: 'Which payment methods do you accept?' },
        { answer: 'Yes, you can cancel your subscription at any time from your account settings.', id: 'cancel', question: 'Can I cancel my subscription?' },
      ],
      title: 'Frequently asked questions',
      variant: 'framed',
    },
    plain: {
      items: [
        { answer: 'Getting started is easy: create an account and follow the guide.', id: 'start', question: 'How do I get started?' },
        { answer: 'We accept the major credit cards, PayPal and bank transfers.', id: 'payment', question: 'Which payment methods do you accept?' },
        { answer: 'Yes, you can cancel your subscription at any time from your account settings.', id: 'cancel', question: 'Can I cancel my subscription?' },
      ],
      title: 'Frequently asked questions',
    },
  },
  metadata: {
    kind: 'recipe',
    name: 'Faq',
    reactTag: 'Faq',
    tags: [WEBSITE_TAG.content],
    variants: [
      {
        description: 'Title and a full-width list of questions, with no frame. The title is centred, or left-aligned with align="start".',
        name: 'plain',
        sourceIds: ['generic/Faq/Display1', 'baremetal/Faq/Display1'],
      },
      {
        description: 'Raised, bordered column holding the questions, with an optional aside beside it on desktop and below it on mobile.',
        name: 'framed',
        sourceIds: ['generic/Faq/Display2'],
      },
    ],
  },
};

export { Faq, type FaqItem, type FaqProp, FaqEntry };
