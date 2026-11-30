/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Combobox, ComboboxContent, ComboboxControl } from '../../src';

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
];

function getForm(container: HTMLElement): HTMLFormElement {
  return container.querySelector('form')!;
}

function getInput(container: HTMLElement): HTMLInputElement {
  return container.querySelector('[data-ods="combobox-control"] input') as HTMLInputElement;
}

function submitted(form: HTMLFormElement): [string, FormDataEntryValue][] {
  return [...new FormData(form).entries()];
}

describe('Combobox form submission', () => {
  it('should submit the selected value, not its label', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );

    await waitFor(() => expect(submitted(getForm(container))).toEqual([['fruit', 'apple']]));
  });

  it('should submit every selected value in multiple mode', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple', 'banana'] } items={ items } multiple name="fruits">
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );

    await waitFor(() => expect(submitted(getForm(container))).toEqual([['fruits', 'apple'], ['fruits', 'banana']]));
  });

  it('should submit nothing without a selection', async() => {
    const { container } = render(
      <form>
        <Combobox items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );

    await waitFor(() => expect(getInput(container)).toBeTruthy());
    expect(submitted(getForm(container))).toEqual([]);
  });

  it('should submit nothing when disabled, as a disabled select', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple'] } disabled items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );

    await waitFor(() => expect(container.querySelector('input[type="hidden"]')).toBeTruthy());
    expect(submitted(getForm(container))).toEqual([]);
  });

  it('should keep the visible input first in the control, for the selectors that take the first one', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );

    await waitFor(() => expect(container.querySelector('input[type="hidden"]')).toBeTruthy());
    expect(getInput(container).getAttribute('role')).toBe('combobox');
  });

  it('should submit a custom value once the user selects it', async() => {
    const { container } = render(
      <form>
        <Combobox allowCustomValue items={ items } name="fruit" newElementLabel="New: ">
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'cherry' } });
    fireEvent.click(screen.getByText('New: cherry'));

    expect(submitted(getForm(container))).toEqual([['fruit', 'cherry']]);
  });

  it('should not submit a required field with Enter on text no option matches', async() => {
    const onSubmit = jest.fn((event: Event) => event.preventDefault());
    const { container } = render(
      <form onSubmit={ (event) => onSubmit(event.nativeEvent) }>
        <Combobox items={ items } name="fruit" required>
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );
    const input = getInput(container);

    fireEvent.change(input, { target: { value: 'zzz' } });

    // jsdom has no implicit submission: the browser submits the form when the Enter keydown is not prevented.
    if (fireEvent.keyDown(input, { key: 'Enter' })) {
      getForm(container).requestSubmit();
    }

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('should not submit the form with its caret button', async() => {
    const onSubmit = jest.fn((event: Event) => event.preventDefault());
    const { container } = render(
      <form onSubmit={ (event) => onSubmit(event.nativeEvent) }>
        <Combobox items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );
    const caret = container.querySelector('button[aria-hidden="true"]') as HTMLButtonElement;

    expect(caret.type).toBe('button');

    act(() => caret.click());

    expect(onSubmit).not.toHaveBeenCalled();
  });
});
