import { ProgressBar } from '../../src';

export default {
  component: ProgressBar,
  title: 'Tests accessibility',
};

export const Default = () => (
  <ProgressBar aria-label="Converting" />
);

export const Indeterminate = () => (
  <ProgressBar
    aria-label="Converting"
    value="indeterminate" />
);

export const Value = () => (
  <ProgressBar
    aria-label="Converting"
    value="50" />
);
