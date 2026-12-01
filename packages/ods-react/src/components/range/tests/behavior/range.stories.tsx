import { Range } from '../../src';

export default {
  component: Range,
  title: 'Tests behavior',
};

export const dual = () => (
  <>
    <button data-testid="before">Before</button>
    <Range defaultValue={ [20, 80] } />
  </>
);
