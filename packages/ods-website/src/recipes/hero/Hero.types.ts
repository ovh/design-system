import { type ReactNode } from 'react';
import { type WebsiteAction, type WebsiteMedia } from '../../constants/action';

type HeroBaseProp = {
  className?: string,
  description?: ReactNode,
  /** The level of the title: 1 on a page's main hero, 2 under another heading. */
  headingLevel?: 1 | 2,
  media?: WebsiteMedia,
  title: ReactNode,
};

type HeroSplitProp = HeroBaseProp & {
  /** A breadcrumb, passed as an element (an ODS Breadcrumb), rendered above the eyebrow in the on-brand colours of the band. */
  breadcrumb?: ReactNode,
  eyebrow?: ReactNode,
  features?: string[],
  primaryAction?: WebsiteAction,
  secondaryAction?: WebsiteAction,
  variant?: 'split',
};

type HeroCardProp = HeroBaseProp & {
  badge?: ReactNode,
  /** `content` keeps the description under the title, `aside` moves it under the media. */
  descriptionPlacement?: 'aside' | 'content',
  variant: 'card',
};

type HeroSearchProp = HeroBaseProp & {
  /** The URL the search form submits to, so that the search works with no JavaScript. */
  action: string,
  /** The name of the query field in the submitted URL. */
  inputName?: string,
  /** When set, the submit is intercepted and this receives the trimmed query instead of navigating. */
  onSearch?: (query: string) => void,
  /** The accessible name of the search field. */
  searchLabel: string,
  /** The visible hint inside the field. Without it, the field shows searchLabel, so a sighted reader always has one. */
  searchPlaceholder?: string,
  /** The text of the submit button. */
  submitLabel: string,
  variant: 'search',
};

type HeroProp = HeroSplitProp | HeroCardProp | HeroSearchProp;

export {
  type HeroBaseProp,
  type HeroCardProp,
  type HeroProp,
  type HeroSearchProp,
  type HeroSplitProp,
};
