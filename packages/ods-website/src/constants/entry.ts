import { type ReactElement } from 'react';
import { type WebsiteTag } from './tag';

type WebsiteKind = 'component' | 'recipe';

type WebsiteVariant = {
  description: string,
  name: string,
  sourceIds: string[],
};

type WebsiteMetadata = {
  kind: WebsiteKind,
  name: string,
  reactTag: string,
  tags: WebsiteTag[],
  variants: WebsiteVariant[],
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type WebsiteEntry<P = any> = {
  Component: (props: P) => ReactElement | null,
  examples: Record<string, P>,
  metadata: WebsiteMetadata,
};

export { type WebsiteEntry, type WebsiteKind, type WebsiteMetadata, type WebsiteVariant };
