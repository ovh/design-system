import { type DateValue, parseDate } from '@ark-ui/react/date-picker';
import { DATEPICKER_VIEW, type DatepickerView } from '../constants/datepicker-view';

function getDefaultView(defaultView?: DatepickerView, maxView?: DatepickerView, minView?: DatepickerView): DatepickerView | undefined {
  const defaultValue = getViewValue(defaultView);
  const maxValue = getViewValue(maxView);
  const minValue = getViewValue(minView);

  if (minValue) {
    return defaultValue > minValue ? defaultView : minView;
  }

  if (maxValue) {
    return (defaultValue && defaultValue < maxValue) ? defaultView : maxView;
  }

  return defaultView || minView || maxView;
}

function getViewValue(view?: DatepickerView): number {
  switch (view) {
    case DATEPICKER_VIEW.day:
      return 1;
    case DATEPICKER_VIEW.month:
      return 2;
    case DATEPICKER_VIEW.year:
      return 3;
    default:
      return 0;
  }
}

/* The day of the week of a calendar date (0 for Sunday), whatever the time zone of the browser:
   the date at midnight in Paris, read in local time, is the day before west of Paris. */
function getWeekDay(value: DateValue): number {
  return new Date(Date.UTC(value.year, value.month - 1, value.day)).getUTCDay();
}

function isSameAsDateValue(date: Date, dateValue: DateValue): boolean {
  const dateAsString = `${date.getFullYear()}-${(date.getMonth()+1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;

  return dateAsString === dateValue.toString();
}

// The calendar date at local midnight, so that its local fields, read back by toDateValue, are that date.
function toDate(value: DateValue): Date {
  return new Date(value.year, value.month - 1, value.day);
}

function toDateValue(value?: Date | string | null): DateValue | null | undefined {
  if (value) {
    return parseDate(value);
  }
  if (value === null) {
    return null;
  }
  return undefined;
}

export {
  getDefaultView,
  getWeekDay,
  isSameAsDateValue,
  toDate,
  toDateValue,
};
