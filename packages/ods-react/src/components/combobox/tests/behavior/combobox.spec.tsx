/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { type JSX } from 'react';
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

function pressEnter(container: HTMLElement): void {
  // jsdom has no implicit submission: the browser submits the form when the Enter keydown is not prevented.
  if (fireEvent.keyDown(getInput(container), { key: 'Enter' })) {
    getForm(container).requestSubmit();
  }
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

    fireEvent.change(getInput(container), { target: { value: 'zzz' } });
    pressEnter(container);

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('should submit a required field with Enter once an option is selected', async() => {
    const onSubmit = jest.fn((event: SubmitEvent) => {
      event.preventDefault();
      return submitted(event.target as HTMLFormElement);
    });
    const { container } = render(
      <form onSubmit={ (event) => onSubmit(event.nativeEvent as SubmitEvent) }>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit" required>
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    pressEnter(container);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.results[0].value).toEqual([['fruit', 'apple']]);
  });

  it('should select with Enter the option whose label is typed, whatever its case', async() => {
    const onValueChange = jest.fn();
    const { container } = render(
      <form onSubmit={ (event) => event.preventDefault() }>
        <Combobox items={ items } name="fruit" onValueChange={ onValueChange } required>
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'apple' } });

    expect(fireEvent.keyDown(getInput(container), { key: 'Enter' })).toBe(false);
    expect(onValueChange).toHaveBeenLastCalledWith({ value: ['apple'] });
    expect(getInput(container).value).toBe('Apple');
    expect(submitted(getForm(container))).toEqual([['fruit', 'apple']]);
  });

  it('should add with Enter the option whose label is typed, in multiple mode', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['banana'] } items={ items } multiple name="fruits">
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'Apple' } });
    fireEvent.keyDown(getInput(container), { key: 'Enter' });

    expect(submitted(getForm(container))).toEqual([['fruits', 'banana'], ['fruits', 'apple']]);
  });

  it('should deselect when the text is erased, in single mode', async() => {
    const onValueChange = jest.fn();
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit" onValueChange={ onValueChange }>
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'App' } });

    expect(submitted(getForm(container))).toEqual([['fruit', 'apple']]);

    fireEvent.change(getInput(container), { target: { value: '' } });

    expect(onValueChange).toHaveBeenLastCalledWith({ value: [] });
    expect(submitted(getForm(container))).toEqual([]);
  });

  it('should not submit with Enter a selection the field no longer shows, in single mode', async() => {
    const onSubmit = jest.fn((event: Event) => event.preventDefault());
    const { container } = render(
      <form onSubmit={ (event) => onSubmit(event.nativeEvent) }>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'Ban' } });
    pressEnter(container);

    expect(onSubmit).not.toHaveBeenCalled();
    expect(submitted(getForm(container))).toEqual([['fruit', 'apple']]);
  });

  it('should submit with Enter a selection whose label is typed in another case', async() => {
    const onSubmit = jest.fn((event: Event) => event.preventDefault());
    const { container } = render(
      <form onSubmit={ (event) => onSubmit(event.nativeEvent) }>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit">
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'apple ' } });
    pressEnter(container);

    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('should keep the tags when the text is erased, in multiple mode', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple', 'banana'] } items={ items } multiple name="fruits">
          <ComboboxControl />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    fireEvent.change(getInput(container), { target: { value: 'ch' } });
    fireEvent.change(getInput(container), { target: { value: '' } });

    expect(submitted(getForm(container))).toEqual([['fruits', 'apple'], ['fruits', 'banana']]);
  });

  it('should remove the submitted value with the clear button', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit">
          <ComboboxControl clearable />
          <ComboboxContent createPortal={ false } />
        </Combobox>
      </form>,
    );

    act(() => screen.getByLabelText('Clear input').click());

    expect(getInput(container).value).toBe('');
    expect(submitted(getForm(container))).toEqual([]);
  });

  it('should submit the controlled value, and follow it', async() => {
    const renderForm = (value: string[]): JSX.Element => (
      <form>
        <Combobox items={ items } name="fruit" value={ value }>
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>
    );
    const { container, rerender } = render(renderForm(['apple']));

    expect(submitted(getForm(container))).toEqual([['fruit', 'apple']]);

    rerender(renderForm(['banana']));

    expect(submitted(getForm(container))).toEqual([['fruit', 'banana']]);

    rerender(renderForm([]));

    expect(submitted(getForm(container))).toEqual([]);
  });

  it('should still submit its value when read-only', async() => {
    const { container } = render(
      <form>
        <Combobox defaultValue={ ['apple'] } items={ items } name="fruit" readOnly>
          <ComboboxControl />
          <ComboboxContent />
        </Combobox>
      </form>,
    );

    expect(getInput(container).readOnly).toBe(true);
    expect(submitted(getForm(container))).toEqual([['fruit', 'apple']]);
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
