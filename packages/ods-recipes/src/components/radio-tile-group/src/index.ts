import { RadioTileGroup as CssModule } from './css-modules';
import { type ComponentMetadata, type ComponentRecipe } from '../../../constants/recipe';
import { SEARCH_TAG } from '../../../constants/search-tag';

const metadata: ComponentMetadata = {
  name: 'Radio Tile Group',
  reactTag: 'RadioTileGroup',
  tags: [
    SEARCH_TAG.form,
    SEARCH_TAG.interactive,
  ],
};

const RadioTileGroup: ComponentRecipe = {
  CssModule,
  Tailwind: () => null,
  metadata,
};

export {
  RadioTileGroup,
};
