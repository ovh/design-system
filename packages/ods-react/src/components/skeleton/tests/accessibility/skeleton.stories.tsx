import { Skeleton } from '../../src';

export default {
  component: Skeleton,
  title: 'Tests accessibility',
};

export const Loading = () => (
  <div aria-busy="true">
    <Skeleton />
  </div>
);
