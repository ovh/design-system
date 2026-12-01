import { Divider } from '../../src';

export default {
  component: Divider,
  title: 'Tests rendering',
};

export const render = () => (
  <Divider data-testid="render" />
);
