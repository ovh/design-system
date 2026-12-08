import { type ReactElement } from 'react';
import { type SearchTag } from './search-tag';

enum SOURCE {
  cssModules = 'css-modules',
  readMe = 'README.md',
  tailwind = 'tailwind',
}

type Source = `${SOURCE}`;

const SOURCES = Object.freeze(Object.values(SOURCE));

type ComponentVariant = {
  description: string,
  name: string,
}

type ComponentMetadata = {
  name: string,
  reactTag: string,
  tags: Array<SearchTag | string>,
  /** The looks the recipe offers, each implemented in `css-modules/variants/<name>`. The first one is the default. */
  variants?: ComponentVariant[],
}

type ComponentSource = {
  [SOURCE.cssModules]: Record<string, string>,
  [SOURCE.readMe]: string,
  [SOURCE.tailwind]?: Record<string, string>,
}

type ComponentMetadataWithSources = ComponentMetadata & {
  odsComponents: string[],
  source: ComponentSource,
  /** The source files of each variant: variant name, then file name, then content. Not rendered by the docs yet. */
  variantSource?: Record<string, Record<string, string>>,
}

type ComponentRecipe<T = Record<string, never>> = {
  CssModule: (prop: T) => ReactElement,
  Tailwind: (prop: T) => ReactElement | null,
  /**
   * Props that render the recipe: one entry per variant name, or `default` for a recipe without variants.
   * Not rendered by the docs yet.
   */
  examples?: Record<string, T>,
  metadata: ComponentMetadata,
}

export {
  type ComponentMetadata,
  type ComponentMetadataWithSources,
  type ComponentRecipe,
  type ComponentSource,
  type ComponentVariant,
  SOURCE,
  SOURCES,
  type Source,
};
