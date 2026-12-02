import { PasswordField as CssModule } from './css-modules';
import { type ComponentMetadata, type ComponentRecipe } from '../../../constants/recipe';
import { SEARCH_TAG } from '../../../constants/search-tag';

const metadata: ComponentMetadata = {
  name: 'Password Field',
  reactTag: 'PasswordField',
  tags: [
    SEARCH_TAG.form,
    SEARCH_TAG.interactive,
  ],
};

const PasswordField: ComponentRecipe = {
  CssModule,
  Tailwind: () => null,
  metadata,
};

export {
  PasswordField,
};
