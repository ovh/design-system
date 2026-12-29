import { useDatePickerContext } from '@ark-ui/react/date-picker';
import { type ComponentPropsWithRef, type FC, type FocusEvent, type InputEvent, type JSX, forwardRef, useEffect, useState } from 'react';
import { type Locale } from '../../../../../utils/locales';
import { useFormField } from '../../../../form-field/src';
import { INPUT_TYPE, Input } from '../../../../input/src';
import { useDatepicker } from '../../contexts/useDatepicker';
import { type DateFormat, isTypeable, parseFormattedDate } from '../../controller/datepicker';

interface DatepickerInputProp extends ComponentPropsWithRef<'input'> {
  clearable?: boolean,
  loading?: boolean,
}

const DatepickerInput: FC<DatepickerInputProp> = forwardRef(({
  clearable,
  id,
  loading,
  ...props
}, ref): JSX.Element => {
  const { clearValue, getInputProps, setFocusedValue } = useDatePickerContext();
  const { dateFormat, i18n, invalid, locale, required } = useDatepicker();
  const fieldContext = useFormField();
  const { defaultValue, id: defaultId, ...arkProp } = getInputProps();
  const [inputValue, setInputValue] = useState(defaultValue ?? '');
  const [blurCount, setBlurCount] = useState(0);

  useEffect(() => {
    setInputValue(defaultValue ?? '');
  }, [blurCount, defaultValue]);

  // Ark only accepts the separator of the locale, and removes any other from the typed value.
  const handleFormattedInput = (value: string, format: DateFormat): void => {
    if (!value) {
      clearValue();
      return;
    }
    const date = parseFormattedDate(value, format);

    if (date) {
      setFocusedValue(date);
    }
  };

  const handleBeforeInput = (e: InputEvent<HTMLInputElement>): void => {
    // A pasted text is let through: it is formatted on blur.
    if (dateFormat && e.data?.length === 1 && !isTypeable(e.data, dateFormat)) {
      e.preventDefault();
    }
    props.onBeforeInput?.(e);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>): void => {
    (props.onBlur ?? arkProp.onBlur)?.(e);
    // The typed text may stand for the date already selected, which leaves defaultValue unchanged.
    // Ark selects the date in a microtask: updating before it would empty the input for a render.
    queueMicrotask(() => setBlurCount((count) => count + 1));
  };

  const handleInput = (e: InputEvent<HTMLInputElement>): void => {
    setInputValue(e.currentTarget.value);
    if (dateFormat) {
      handleFormattedInput(e.currentTarget.value, dateFormat);
    } else {
      arkProp.onInput?.(e);
    }
    props.onInput?.(e);
  };

  return (
    <Input
      { ...arkProp }
      { ...props }
      { ...(dateFormat ? { onBeforeInput: handleBeforeInput, onBlur: handleBlur } : {}) }
      clearable={ clearable }
      i18n={ i18n }
      id={ id || defaultId }
      invalid={ invalid || fieldContext?.invalid }
      loading={ loading }
      locale={ locale as Locale }
      onInput={ handleInput }
      ref={ ref }
      required={ required }
      type={ INPUT_TYPE.text }
      value={ inputValue } />
  );
});

DatepickerInput.displayName = 'DatepickerInput';

export {
  DatepickerInput,
  type DatepickerInputProp,
};
