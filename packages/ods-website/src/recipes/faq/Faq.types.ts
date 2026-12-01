import { type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { type DataAttributes } from '../../constants/action';

/**
 * A question of a FAQ: a native details element, forwarding its extra attributes and its data attributes.
 * The id is the identifier of the item, the first argument of onToggle; it is not the HTML id.
 */
type FaqItem = Omit<ComponentPropsWithoutRef<'details'>, 'children' | 'id' | 'onToggle' | 'open'> & DataAttributes & {
  answer: ReactNode,
  id: string,
  open?: boolean,
  question: ReactNode,
};

type FaqBaseProp = {
  className?: string,
  headingLevel?: 2 | 3,
  items: FaqItem[],
  onToggle?: (id: string, open: boolean) => void,
  title?: ReactNode,
};

type FaqProp =
  | FaqBaseProp & { align?: 'center' | 'start', variant?: 'plain' }
  | FaqBaseProp & { aside?: ReactNode, variant: 'framed' };

export { type FaqBaseProp, type FaqItem, type FaqProp };
