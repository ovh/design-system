import { parseDate } from '@ark-ui/react/date-picker';
import { DATEPICKER_VIEW } from '../../src/constants/datepicker-view';
import { getDateFormat, getDefaultView, getWeekDay, isTypeable, parseFormattedDate } from '../../src/controller/datepicker';

describe('Datepicker controller', () => {
  describe('getDateFormat', () => {
    it('should read the order and the separators', () => {
      expect(getDateFormat((date) => date.toLocaleDateString('nl'))).toEqual({ order: ['day', 'month', 'year'], separators: '--' });
      expect(getDateFormat((date) => date.toLocaleDateString('en-US'))).toEqual({ order: ['month', 'day', 'year'], separators: '//' });
      expect(getDateFormat((date) => date.toLocaleDateString('en-GB', { dateStyle: 'short' }))?.order).toEqual(['day', 'month', 'year']);
      expect(getDateFormat(() => '00.11.25')).toEqual({ order: ['year', 'month', 'day'], separators: '..' });
    });

    it('should ignore a format that is not a full date in digits', () => {
      expect(getDateFormat((date) => `${date.getFullYear()}`)).toBeUndefined();
      expect(getDateFormat((date) => date.toLocaleDateString('en', { dateStyle: 'long' }))).toBeUndefined();
      expect(getDateFormat(() => 'Sat 25/11/2000')).toBeUndefined();
      expect(getDateFormat(() => '20001125')).toBeUndefined();
      expect(getDateFormat(() => '')).toBeUndefined();
    });
  });

  describe('typed format', () => {
    const format = getDateFormat(() => '25-11-2000')!;

    it('should only accept digits and the separators', () => {
      expect(isTypeable('1', format)).toBe(true);
      expect(isTypeable('-', format)).toBe(true);
      expect(isTypeable('/', format)).toBe(false);
      expect(isTypeable('a', format)).toBe(false);
    });

    it('should parse the date in the order of the format', () => {
      expect(parseFormattedDate('03-04-2026', format)?.toString()).toBe('2026-04-03');
      expect(parseFormattedDate('3-4-26', format)?.toString()).toBe('2026-04-03');
      expect(parseFormattedDate('31-02-2026', format)?.toString()).toBe('2026-02-28');
    });

    it.each(['', '-', '32-01-2026', '01-13-2026', '01-01-202', '1-2-2026-4'])('should not parse "%s"', (value) => {
      expect(parseFormattedDate(value, format)).toBeUndefined();
    });
  });

  describe('getDefaultView', () => {
    describe('with only one arg defined', () => {
      it('should return undefined if none are set', () => {
        expect(getDefaultView()).toBeUndefined();
      });

      it('should return min view if no default', () => {
        expect(getDefaultView(undefined, DATEPICKER_VIEW.year, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(undefined, undefined, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
      });

      it('should return max view if no default and no min', () => {
        expect(getDefaultView(undefined, DATEPICKER_VIEW.year, undefined)).toBe(DATEPICKER_VIEW.year);
      });

      it('should return max view if no default and no min', () => {
        expect(getDefaultView(undefined, DATEPICKER_VIEW.year, undefined)).toBe(DATEPICKER_VIEW.year);
      });
    });

    describe('with default and min', () => {
      it('should return default if not less than min', () => {
        expect(getDefaultView(DATEPICKER_VIEW.day, undefined, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.month, undefined, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.year, undefined, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, undefined, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.year);
      });

      it('should return min if default is less than min', () => {
        expect(getDefaultView(DATEPICKER_VIEW.day, undefined, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, undefined, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
      });
    });

    describe('with default and max', () => {
      it('should return default if not more than max', () => {
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.month, undefined)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.year, undefined)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.year, undefined)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.year, undefined)).toBe(DATEPICKER_VIEW.year);
      });

      it('should return max if default is more than max', () => {
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.day, undefined)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.month, undefined)).toBe(DATEPICKER_VIEW.month);
      });
    });

    describe('with min and max', () => {
      it('should always return min', () => {
        expect(getDefaultView(undefined, DATEPICKER_VIEW.day, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.day, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.day, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.month, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.month, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.month, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.year, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.year, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(undefined, DATEPICKER_VIEW.year, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
      });
    });

    describe('with default, min and max', () => {
      it('should return min if default is less than min, default otherwise', () => {
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.day, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.day, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.day, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.month, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.month, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.month, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.year, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.day);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.year, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.day, DATEPICKER_VIEW.year, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);

        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.day, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.day, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.day, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.month, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.month, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.month, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.year, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.year, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.month);
        expect(getDefaultView(DATEPICKER_VIEW.month, DATEPICKER_VIEW.year, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);

        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.day, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.day, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.day, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.month, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.month, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.month, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.year, DATEPICKER_VIEW.day)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.year, DATEPICKER_VIEW.month)).toBe(DATEPICKER_VIEW.year);
        expect(getDefaultView(DATEPICKER_VIEW.year, DATEPICKER_VIEW.year, DATEPICKER_VIEW.year)).toBe(DATEPICKER_VIEW.year);
      });
    });
  });

  // The spec script runs this file again west of Paris (TZ=America/New_York), where the date
  // at midnight in Paris, read in local time, falls on the day before.
  describe('getWeekDay', () => {
    it('should return the day of the date itself', () => {
      expect(getWeekDay(parseDate('2026-12-07'))).toBe(1);
      expect(getWeekDay(parseDate('2026-12-13'))).toBe(0);
    });
  });
});
