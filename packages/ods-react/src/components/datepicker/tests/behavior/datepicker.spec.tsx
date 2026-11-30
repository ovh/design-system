/**
 * @jest-environment jsdom
 */
import { render, screen } from '@testing-library/react';
import { FormField } from '../../../form-field/src';
import { Datepicker, DatepickerControl } from '../../src';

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
