import { Radio, RadioControl, RadioGroup, RadioLabel } from '../../src';

export default {
  component: RadioGroup,
  title: 'Tests rendering',
};

export const checked = () => (
  <RadioGroup defaultValue="checked">
    <Radio value="checked">
      <RadioControl data-testid="checked" />

      <RadioLabel>Checked</RadioLabel>
    </Radio>
  </RadioGroup>
);

export const checkedInvalid = () => (
  <RadioGroup defaultValue="checked-invalid">
    <Radio
      invalid
      value="checked-invalid">
      <RadioControl data-testid="checked-invalid" />

      <RadioLabel>Checked invalid</RadioLabel>
    </Radio>
  </RadioGroup>
);
