import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { Timepicker, TimepickerControl, TimepickerTimezoneList } from '../../src';

export default {
  component: Timepicker,
  title: 'Tests accessibility',
};

export const Default = () => (
  <FormField>
    <FormFieldLabel>Starting time:</FormFieldLabel>

    <Timepicker withSeconds>
      <TimepickerControl />
      <TimepickerTimezoneList />
    </Timepicker>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Starting time:</FormFieldLabel>

    <Timepicker defaultValue="12:00" disabled>
      <TimepickerControl />
      <TimepickerTimezoneList />
    </Timepicker>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>Starting time:</FormFieldLabel>

    <Timepicker defaultValue="12:00">
      <TimepickerControl />
      <TimepickerTimezoneList />
    </Timepicker>

    <FormFieldError>The starting time must be in the future</FormFieldError>
  </FormField>
);

export const ReadOnly = () => (
  <FormField>
    <FormFieldLabel>Starting time:</FormFieldLabel>

    <Timepicker defaultValue="12:00" readOnly>
      <TimepickerControl />
      <TimepickerTimezoneList />
    </Timepicker>
  </FormField>
);
