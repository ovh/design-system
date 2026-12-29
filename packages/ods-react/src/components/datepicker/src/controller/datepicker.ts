import { type DateValue, parseDate } from '@ark-ui/react/date-picker';
import { DATEPICKER_VIEW, type DatepickerView } from '../constants/datepicker-view';

type DatePart = 'day' | 'month' | 'year';

interface DateFormat {
  order: DatePart[],
  separators: string,
}

const SAMPLE_DATE = new Date(2000, 10, 25);
const SAMPLE_PARTS: Record<string, DatePart> = {
  '00': 'year',
  '11': 'month',
  '2000': 'year',
  '25': 'day',
};
const YEAR_COERCION = 10;

/* The order and the separators of the dates a formatter writes, read from a sample date.
   Undefined when they cannot be typed back as a day, a month and a year in digits. */
function getDateFormat(formatter: (date: Date) => string): DateFormat | undefined {
  const sample = formatter(SAMPLE_DATE);
  const order = (sample.match(/\d+/g) || []).map((part) => SAMPLE_PARTS[part]);
  const separators = sample.replace(/\d/g, '');

  if (order.length !== 3 || !separators || /\p{L}/u.test(separators) || !(['day', 'month', 'year'] as const).every((part) => order.includes(part))) {
    return undefined;
  }
  return { order, separators };
}

function getFullYear(year: string): number {
  if (year.length !== 2) {
    return Number(year);
  }
  const currentYear = new Date().getFullYear();
  const fullYear = currentYear - currentYear % 100 + Number(year);

  return fullYear > currentYear + YEAR_COERCION ? fullYear - 100 : fullYear;
}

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

function isTypeable(text: string, { separators }: DateFormat): boolean {
  return [...text].every((char) => /\d/.test(char) || separators.includes(char));
}

// As with the format of a locale, the parts not typed yet are those of today.
function parseFormattedDate(value: string, { order }: DateFormat): DateValue | undefined {
  const typedParts = value.match(/\d+/g) || [];

  if (!typedParts.length || typedParts.length > order.length) {
    return undefined;
  }

  const today = new Date();
  const parts = { day: today.getDate(), month: today.getMonth() + 1, year: today.getFullYear() };
  typedParts.forEach((typedPart, index) => {
    parts[order[index]] = order[index] === 'year' ? getFullYear(typedPart) : Number(typedPart);
  });
  const { day, month, year } = parts;

  if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1000 || year > 9999) {
    return undefined;
  }
  // set() brings a day past the end of the month back to its last day.
  return parseDate(`${year}-${month.toString().padStart(2, '0')}-01`).set({ day });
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
  type DateFormat,
  getDateFormat,
  getDefaultView,
  getWeekDay,
  isSameAsDateValue,
  isTypeable,
  parseFormattedDate,
  toDate,
  toDateValue,
};
