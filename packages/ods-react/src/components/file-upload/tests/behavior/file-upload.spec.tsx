/**
 * @jest-environment jsdom
 */
import { act, render, screen } from '@testing-library/react';
import { FormField, FormFieldLabel } from '../../../form-field/src';
import { FileUpload } from '../../src';

describe('FileUpload trigger name', () => {
  it('should be named by the label of the FormField, then by its own text', async() => {
    render(<FormField><FormFieldLabel>Identity document</FormFieldLabel><FileUpload /></FormField>);
    await act(async() => {});

    expect(screen.getByRole('button', { name: 'Identity document Browse files' })).toBeTruthy();
  });

  it('should be named by its own text outside a FormField', () => {
    render(<FileUpload />);

    expect(screen.getByRole('button', { name: 'Browse files' })).toBeTruthy();
  });
});
