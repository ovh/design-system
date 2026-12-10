import { Kbd } from '../../src';

export default {
  component: Kbd,
  title: 'Tests accessibility',
};

export const Default = () => (
  <p>
    Press <Kbd>Cmd</Kbd> + <Kbd>K</Kbd> to open the search.
  </p>
);
