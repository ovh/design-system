import { Checkbox, CheckboxControl, CheckboxLabel } from '../../src';

export default {
  component: Checkbox,
  title: 'Tests rendering',
};

export const checked = () => (
  <Checkbox defaultChecked>
    <CheckboxControl data-testid="checked" />

    <CheckboxLabel>
      Checked
    </CheckboxLabel>
  </Checkbox>
);

export const inScrollContainer = () => (
  <div style={{ height: '100px', overflow: 'auto' }}>
    { /* Taller than the viewport: a shorter spacer keeps the hidden input in view and the test passes without the fix. */ }
    <div style={{ height: '2000px' }} />
    <Checkbox>
      <CheckboxControl />
      <CheckboxLabel>Label</CheckboxLabel>
    </Checkbox>
  </div>
);

