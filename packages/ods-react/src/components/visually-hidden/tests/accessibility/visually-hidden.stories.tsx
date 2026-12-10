import { Button } from '../../../button/src';
import { ICON_NAME, Icon } from '../../../icon/src';
import { Link } from '../../../link/src';
import { VisuallyHidden } from '../../src';

export default {
  component: VisuallyHidden,
  title: 'Tests accessibility',
};

export const IconButton = () => (
  <Button>
    <Icon name={ ICON_NAME.trash } />
    <VisuallyHidden>Delete the file</VisuallyHidden>
  </Button>
);

export const LinkContext = () => (
  <Link href="#">
    Read more<VisuallyHidden> about the billing of your VPS</VisuallyHidden>
  </Link>
);

export const Status = () => (
  <>
    <Button>Save</Button>

    <VisuallyHidden role="status" />
  </>
);
