/**
 * @jest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import { FormField } from '../../../form-field/src';
import { Datepicker, DatepickerContent, DatepickerControl } from '../../src';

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
