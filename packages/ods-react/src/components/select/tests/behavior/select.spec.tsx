/**
 * @jest-environment jsdom
 */
import { act, render, screen } from '@testing-library/react';
import { Select, SelectContent, SelectControl } from '../../src';

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
];

describe('Select behavior', () => {
  it('should submit the selected value with the form', async() => {
    const { container } = render(
      <form>
        <Select defaultValue={ ['banana'] } items={ items } name="fruit">
          <SelectControl />
          <SelectContent />
        </Select>
      </form>,
    );
    await act(async() => {});

    expect([...new FormData(container.querySelector('form')!).entries()]).toEqual([['fruit', 'banana']]);
  });

  it('should show the controlled value, and follow it', async() => {
    const { rerender } = render(
      <Select items={ items } value={ ['apple'] }>
        <SelectControl />
        <SelectContent />
      </Select>,
    );
    await act(async() => {});

    expect(screen.getByRole('combobox').textContent).toContain('Apple');

    rerender(
      <Select items={ items } value={ ['banana'] }>
        <SelectControl />
        <SelectContent />
      </Select>,
    );
    await act(async() => {});

    expect(screen.getByRole('combobox').textContent).toContain('Banana');
  });

  it('should read as disabled when read-only, and stay focusable', async() => {
    render(
      <Select items={ items } readOnly>
        <SelectControl />
        <SelectContent />
      </Select>,
    );
    await act(async() => {});
    const trigger = screen.getByRole('combobox');

    expect(trigger.getAttribute('aria-disabled')).toBe('true');
    expect(trigger.hasAttribute('disabled')).toBe(false);
  });

  it('should disable its trigger and submit nothing when disabled', async() => {
    const { container } = render(
      <form>
        <Select defaultValue={ ['apple'] } disabled items={ items } name="fruit">
          <SelectControl />
          <SelectContent />
        </Select>
      </form>,
    );
    await act(async() => {});

    expect(screen.getByRole('combobox').hasAttribute('disabled')).toBe(true);
    expect([...new FormData(container.querySelector('form')!).entries()]).toEqual([]);
  });
});
