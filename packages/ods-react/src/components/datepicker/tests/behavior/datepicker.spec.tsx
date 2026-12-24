/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { type JSX, useState } from 'react';
import { FormField } from '../../../form-field/src';
import { Datepicker, DatepickerContent, DatepickerControl, type DatepickerValueChangeDetail } from '../../src';

describe('Datepicker invalid state', () => {
  it('should mark the input as invalid with the invalid prop', () => {
    render(<Datepicker invalid><DatepickerControl /></Datepicker>);

    expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBe('true');
  });

  it('should mark the input as invalid in an invalid FormField', () => {
    render(<FormField invalid><Datepicker><DatepickerControl /></Datepicker></FormField>);

    expect(screen.getByRole('textbox').getAttribute('aria-invalid')).toBe('true');
  });

  it('should not mark a valid input as invalid', () => {
    render(<Datepicker><DatepickerControl /></Datepicker>);

    expect(screen.getByRole('textbox').getAttribute('aria-invalid')).not.toBe('true');
  });
});

describe('Datepicker disabled week days', () => {
  // Run again west of Paris by the test:spec script, where the day before used to be disabled.
  it('should disable the given week days and only them', () => {
    const { container } = render(
      <Datepicker defaultOpen defaultValue={ new Date(2026, 11, 15) } disabledWeekDays={ [0, 6] }>
        <DatepickerControl />
        <DatepickerContent createPortal={ false } />
      </Datepicker>,
    );
    const days = [...container.querySelectorAll('[data-part="table-cell-trigger"][data-value]')]
      .filter((cell) => !cell.closest('[hidden]'));

    expect(days.length).toBeGreaterThan(27);
    days.forEach((cell) => {
      const [year, month, day] = cell.getAttribute('data-value')!.split('-').map(Number);
      const weekDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

      expect([cell.getAttribute('data-value'), cell.hasAttribute('data-unavailable')]).toEqual([cell.getAttribute('data-value'), [0, 6].includes(weekDay)]);
    });
  });
});

describe('Datepicker controlled value', () => {
  // Run again west of Paris by the test:spec script, where the day before used to be selected.
  it('should select the day the user clicks', async() => {
    const onValueChange = jest.fn();

    function App(): JSX.Element {
      const [value, setValue] = useState<Date | null>(new Date(2026, 8, 1));

      return (
        <Datepicker
          defaultOpen
          onValueChange={ (detail: DatepickerValueChangeDetail) => {
            onValueChange(detail);
            setValue(detail.value);
          }}
          value={ value }>
          <DatepickerControl />
          <DatepickerContent createPortal={ false } />
        </Datepicker>
      );
    }

    const { container } = render(<App />);
    await act(async() => {
      fireEvent.click(container.querySelector('[data-part="table-cell-trigger"][data-value="2026-09-15"]')!);
    });
    const date: Date = onValueChange.mock.calls[0][0].value;

    expect([date.getFullYear(), date.getMonth(), date.getDate()]).toEqual([2026, 8, 15]);
    expect(container.querySelector('[data-part="table-cell-trigger"][data-selected]')?.getAttribute('data-value')).toBe('2026-09-15');
    expect(screen.getByRole<HTMLInputElement>('textbox').value).toBe('09/15/2026');
  });
});

describe('Datepicker locale', () => {
  function renderLocale(locale?: string): { value: string, weekDays: (string | null)[] } {
    const { container, unmount } = render(
      <Datepicker defaultOpen defaultValue={ new Date(2026, 8, 15) } locale={ locale }>
        <DatepickerControl />
        <DatepickerContent createPortal={ false } />
      </Datepicker>,
    );
    const rendered = {
      value: screen.getByRole<HTMLInputElement>('textbox').value,
      weekDays: [...container.querySelectorAll('[data-part="table-header"]')].map((header) => header.textContent),
    };
    unmount();

    return rendered;
  }

  it('should format the dates in a regional locale', () => {
    expect(renderLocale('fr-CA').value).toBe('2026-09-15');
    expect(renderLocale('en-GB').value).toBe('15/09/2026');
  });

  // A malformed locale threw a RangeError from Intl.
  it.each(['not a locale', 'fr_FR'])('should render with the invalid locale "%s" as without a locale', (locale) => {
    expect(renderLocale(locale)).toEqual(renderLocale());
  });
});
