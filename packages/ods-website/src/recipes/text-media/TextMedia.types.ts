import { type ReactNode } from 'react';
import { type WebsiteAction, type WebsiteMedia } from '../../constants/action';

type TextMediaBaseProp = {
  className?: string,
  description?: ReactNode,
  headingLevel?: 2 | 3,
  media: WebsiteMedia,
  title: ReactNode,
};

type TextMediaSplitProp = TextMediaBaseProp & {
  badges?: ReactNode[],
  mediaPosition?: 'end' | 'start',
  primaryAction?: WebsiteAction,
  secondaryAction?: WebsiteAction,
  surface?: 'decorative' | 'page',
  variant?: 'split',
};

type TextMediaStackedProp = TextMediaBaseProp & {
  mediaPosition?: 'bottom' | 'top',
  mediaRatio?: '16/9' | 'natural',
  variant: 'stacked',
};

type TextMediaProp = TextMediaSplitProp | TextMediaStackedProp;

export { type TextMediaBaseProp, type TextMediaProp, type TextMediaSplitProp, type TextMediaStackedProp };
