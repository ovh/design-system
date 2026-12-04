/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { FormField, FormFieldLabel } from '../../../form-field/src';
import { Toggle, ToggleControl } from '../../src';

describe('Toggle in a FormField', () => {
  it('should be checked by a click on the label of the FormField', async() => {
    render(
      <FormField>
        <FormFieldLabel>Notifications</FormFieldLabel>
        <Toggle>
          <ToggleControl />
        </Toggle>
      </FormField>,
    );
    await act(async() => {});
    const label = screen.getByText('Notifications') as HTMLLabelElement;
    const input = document.getElementById(label.htmlFor) as HTMLInputElement | null;

    expect(input?.type).toBe('checkbox');

    act(() => fireEvent.click(label));

    expect(input?.checked).toBe(true);
  });
});
