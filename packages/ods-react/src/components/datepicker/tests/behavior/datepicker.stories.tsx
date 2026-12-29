import { useState } from 'react';
import { Datepicker, DatepickerContent, DatepickerControl } from '../../src';

export default {
  component: Datepicker,
  title: 'Tests behavior',
};

export const Clearable = () => (
  <Datepicker
    defaultValue={ new Date() }
    locale="en">
    <DatepickerControl clearable />

    <DatepickerContent />
  </Datepicker>
);

export const TypeAndBlur = () => (
  <Datepicker locale="en">
    <DatepickerControl />
    <DatepickerContent />
  </Datepicker>
);

export const DateFormatter = () => (
  <Datepicker
    dateFormatter={ ({ date }) => [
      String(date.getDate()).padStart(2, '0'),
      String(date.getMonth() + 1).padStart(2, '0'),
      date.getFullYear(),
    ].join('-') }
    locale="en">
    <DatepickerControl clearable />
    <DatepickerContent />
  </Datepicker>
);

export const ClearableControlled = () => {
  const [value, setValue] = useState<Date | null>(new Date());

  return (
    <Datepicker
      onValueChange={ ({ value }) => setValue(value) }
      locale="en"
      value={ value }>
      <DatepickerControl clearable />

      <DatepickerContent />
    </Datepicker>
  );
};
