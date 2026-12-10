import { Divider } from '../../src';

export default {
  component: Divider,
  title: 'Tests accessibility',
};

export const Horizontal = () => (
  <Divider data-testid="horizontal" />
);

export const Presentational = () => (
  <div style={{ display: 'flex', height: '40px' }}>
    <span>Before</span>

    <Divider
      data-testid="presentational"
      orientation="vertical"
      role="presentation" />

    <span>After</span>
  </div>
);

export const Vertical = () => (
  <div style={{ display: 'flex', height: '40px' }}>
    <span>Before</span>

    <Divider
      data-testid="vertical"
      orientation="vertical" />

    <span>After</span>
  </div>
);
