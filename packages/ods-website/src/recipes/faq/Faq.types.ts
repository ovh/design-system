import { type HTMLAttributes, type ReactNode } from 'react';

type FaqItem = {
  answer: ReactNode,
  attributes?: HTMLAttributes<HTMLDetailsElement> & Record<`data-${string}`, string>,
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
