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

