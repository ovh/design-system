import { CheckboxTileGroup as CssModule } from './css-modules';
import { type ComponentMetadata, type ComponentRecipe } from '../../../constants/recipe';
import { SEARCH_TAG } from '../../../constants/search-tag';

const metadata: ComponentMetadata = {
  name: 'Checkbox Tile Group',
  reactTag: 'CheckboxTileGroup',
  tags: [
    SEARCH_TAG.form,
    SEARCH_TAG.interactive,
  ],
};

const CheckboxTileGroup: ComponentRecipe = {
  CssModule,
  Tailwind: () => null,
  metadata,
};

export {
  CheckboxTileGroup,
};
