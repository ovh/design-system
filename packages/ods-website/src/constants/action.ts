import { type ComponentPropsWithoutRef, type ReactNode } from 'react';

/** The `data-*` attributes of a link or an image, for the tracking and the CMS editing of the website. */
type DataAttributes = Record<`data-${string}`, string>;

/** A call to action: a link with its label, forwarding its extra attributes and its data attributes. */
type WebsiteAction = Omit<ComponentPropsWithoutRef<'a'>, 'children' | 'href'> & DataAttributes & {
  href: string,
  label: ReactNode,
};

/** An image: its alt text is required, an empty string for a decorative image. */
type WebsiteMedia = Omit<ComponentPropsWithoutRef<'img'>, 'alt' | 'src'> & DataAttributes & {
  alt: string,
  src: string,
};

export { type DataAttributes, type WebsiteAction, type WebsiteMedia };
