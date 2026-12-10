import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { Radio, RadioControl, RadioGroup, RadioLabel } from '../../src';

export default {
  component: RadioGroup,
  title: 'Tests accessibility',
};

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Pick a language:
    </FormFieldLabel>

    <RadioGroup defaultValue="html">
      <Radio value="html">
        <RadioControl />

        <RadioLabel>HTML</RadioLabel>
      </Radio>

      <Radio value="css">
        <RadioControl />

        <RadioLabel>CSS</RadioLabel>
      </Radio>

      <Radio value="js">
        <RadioControl />

        <RadioLabel>JavaScript</RadioLabel>
      </Radio>
    </RadioGroup>
  </FormField>
);

export const DisabledGroup = () => (
  <FormField>
    <FormFieldLabel>
      Pick a language:
    </FormFieldLabel>

    <RadioGroup
      defaultValue="html"
      disabled>
      <Radio value="html">
        <RadioControl />

        <RadioLabel>HTML</RadioLabel>
      </Radio>

      <Radio value="css">
        <RadioControl />

        <RadioLabel>CSS</RadioLabel>
      </Radio>

      <Radio value="js">
        <RadioControl />

        <RadioLabel>JavaScript</RadioLabel>
      </Radio>
    </RadioGroup>
  </FormField>
);

export const DisabledItem = () => (
  <FormField>
    <FormFieldLabel>
      Pick a language:
    </FormFieldLabel>

    <RadioGroup>
      <Radio value="html">
        <RadioControl />

        <RadioLabel>HTML</RadioLabel>
      </Radio>

      <Radio
        disabled
        value="css">
        <RadioControl />

        <RadioLabel>CSS</RadioLabel>
      </Radio>

      <Radio value="js">
        <RadioControl />

        <RadioLabel>JavaScript</RadioLabel>
      </Radio>
    </RadioGroup>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>
      Pick a language:
    </FormFieldLabel>

    <RadioGroup>
      <Radio value="html">
        <RadioControl />

        <RadioLabel>HTML</RadioLabel>
      </Radio>

      <Radio value="css">
        <RadioControl />

        <RadioLabel>CSS</RadioLabel>
      </Radio>

      <Radio value="js">
        <RadioControl />

        <RadioLabel>JavaScript</RadioLabel>
      </Radio>
    </RadioGroup>

    <FormFieldError>
      Pick a language to continue.
    </FormFieldError>
  </FormField>
);
