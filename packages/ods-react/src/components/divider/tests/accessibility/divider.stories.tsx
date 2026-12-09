import { Divider } from '../../src';

export default {
  component: Divider,
  title: 'Tests accessibility',
};

export const horizontal = () => (
  <Divider data-testid="horizontal" />
);

export const presentational = () => (
  <div style={{ display: 'flex', height: '40px' }}>
    <span>Before</span>

    <Divider
      data-testid="presentational"
      orientation="vertical"
      role="presentation" />

    <span>After</span>
  </div>
);

export const vertical = () => (
  <div style={{ display: 'flex', height: '40px' }}>
    <span>Before</span>

    <Divider
      data-testid="vertical"
      orientation="vertical" />

    <span>After</span>
  </div>
);
