import { FormField, FormFieldLabel } from '../../../form-field/src';
import { Range } from '../../src';

export default {
  component: Range,
  title: 'Tests accessibility',
};

export const disabled = () => (
  <FormField>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range
      defaultValue={ [50] }
      disabled />
  </FormField>
);

export const disabledWithTicks = () => (
  <FormField>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range
      defaultValue={ [50] }
      disabled
      ticks={ [{ label: 'Low', value: 0 }, { label: 'High', value: 100 }] } />
  </FormField>
);

export const enabled = () => (
  <FormField>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range defaultValue={ [50] } />
  </FormField>
);
