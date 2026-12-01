import { Spinner } from '../../src';

export default {
  component: Spinner,
  title: 'Tests accessibility',
};

// axe requires a name on a progressbar: the documentation gives it with aria-label.
export const role = () => (
  <Spinner aria-label="Loading" data-testid="role" />
);

export const ariaHidden = () => (
  <Spinner aria-label="Loading" data-testid="aria-hidden" />
);
