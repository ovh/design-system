import { ICON_NAME, Icon } from '../../../icon/src';
import { Button } from '../../src';

export default {
  component: Button,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Button>
    Clear
  </Button>
);

export const IconOnly = () => (
  <Button aria-label="Clear">
    <Icon name={ ICON_NAME.xmark } />
  </Button>
);

export const LabelledBy = () => (
  <>
    <Button aria-labelledby="filter-label">
      <Icon name={ ICON_NAME.filter } />
    </Button>

    <span id="filter-label">Filter your search results</span>
  </>
);

export const Loading = () => (
  <Button loading>
    Save
  </Button>
);
