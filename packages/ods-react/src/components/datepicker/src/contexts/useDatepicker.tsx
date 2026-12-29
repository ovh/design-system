import { type CSSProperties, type JSX, type ReactNode, createContext } from 'react';
import { useContext } from '../../../../utils/context';
import { type INPUT_I18N } from '../../../input/src';
import { type DATEPICKER_DAY } from '../constants/datepicker-day';
import { type DATEPICKER_I18N } from '../constants/datepicker-i18n';
import { type DatepickerView } from '../constants/datepicker-view';
import { type DateFormat } from '../controller/datepicker';

interface DatepickerFormatterArg {
  date: Date,
  locale: string,
}

interface DatepickerOpenChangeDetail {
  open: boolean,
}

interface DatepickerValueChangeDetail {
  value: Date | null,
  valueAsString: string | null,
}

interface DatepickerRootProp {
  /**
   * Format the date to display in the input.
   * When it writes the day, the month and the year in digits, the date is typed in the same format.
   */
  dateFormatter?: (arg: DatepickerFormatterArg) => string,
  /**
   * The initial open state of the datepicker. Use when you don't need to control the open state of the datepicker.
   */
  defaultOpen?: boolean,
  /**
   * The initial selected date. Use when you don't need to control the selected date of the datepicker.
   */
  defaultValue?: Date | string,
  /**
   * The default view of the calendar (day, month, year).
   */
  defaultView?: DatepickerView,
  /**
   * Whether the component is disabled.
   */
  disabled?: boolean,
  /**
   * List of dates that cannot be selected.
   */
  disabledDates?: Date[],
  /**
   * List of week days that cannot be selected.
   */
  disabledWeekDays?: DATEPICKER_DAY[],
  /**
   * Internal translations override (see the Datepicker and Input i18n keys).
   */
  i18n?: Partial<Record<DATEPICKER_I18N | INPUT_I18N.clearButton, string>>,
  /**
   * Whether the component is in error state.
   */
  invalid?: boolean,
  /**
   * The locale to use when formatting the date.
   */
  locale?: string,
  /**
   * The maximum date that can be selected.
   */
  max?: Date | string,
  /**
   * The maximum view of the calendar (day, month, year).
   */
  maxView?: DatepickerView,
  /**
   * The minimum date that can be selected.
   */
  min?: Date | string,
  /**
   * The minimum view of the calendar (day, month, year).
   */
  minView?: DatepickerView,
  /**
   * The name of the form element. Useful for form submission.
   */
  name?: string,
  /**
   * Callback fired when the datepicker open state changes.
   */
  onOpenChange?: (detail: DatepickerOpenChangeDetail) => void
  /**
   * Callback fired when the value changes.
   */
  onValueChange?: (detail: DatepickerValueChangeDetail) => void,
  /**
   * The controlled open state of the datepicker.
   */
  open?: boolean,
  /**
   * The overlay configuration.
   */
  overlayConfig?: {
    /**
     * Whether to flip the position.
     */
    flip?: boolean,
  }
  /**
   * The placeholder text to display in the input.
   */
  placeholder?: string,
  /**
   * Custom style applied to the overlay positioner. Useful if you want to override the overlay z-index.
   */
  positionerStyle?: CSSProperties,
  /**
   * Whether the component is readonly.
   */
  readOnly?: boolean,
  /**
   * Whether the component is required.
   */
  required?: boolean,
  /**
   * The controlled selected date.
   */
  value?: Date | string | null,
  /**
   * The controlled view of the calendar (day, month, year).
   */
  view?: DatepickerView,
}

interface DatepickerProviderProp extends Pick<DatepickerRootProp, 'i18n' | 'invalid' | 'locale' | 'positionerStyle' | 'required'> {
  children: ReactNode,
  dateFormat?: DateFormat,
}

type DatepickerContextType = Omit<DatepickerProviderProp, 'children'>

const DatepickerContext = createContext<DatepickerContextType | undefined>(undefined);

function DatepickerProvider({
  children,
  dateFormat,
  i18n,
  invalid,
  locale,
  positionerStyle,
  required,
}: DatepickerProviderProp): JSX.Element {
  return (
    <DatepickerContext.Provider value={{
      dateFormat,
      i18n,
      invalid,
      locale,
      positionerStyle,
      required,
    }}>
      { children }
    </DatepickerContext.Provider>
  );
}

function useDatepicker(): DatepickerContextType {
  return useContext(DatepickerContext);
}

export {
  type DatepickerContextType,
  type DatepickerFormatterArg,
  type DatepickerOpenChangeDetail,
  DatepickerProvider,
  type DatepickerRootProp,
  type DatepickerValueChangeDetail,
  useDatepicker,
};
