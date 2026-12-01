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

