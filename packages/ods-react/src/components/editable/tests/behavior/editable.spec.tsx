/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { type JSX, useState } from 'react';
import { Editable, EditableDisplay, EditableEditTrigger, type EditableEditingChangeDetail, EditableInput } from '../../src';

function isInputShown(): boolean {
  return !!document.querySelector('[data-ods="editable-input"]');
}

describe('Editable behavior', () => {
  describe('controlled', () => {
    function Controlled({ onEditChange }: { onEditChange: (detail: EditableEditingChangeDetail) => void }): JSX.Element {
      const [editing, setEditing] = useState(false);

      return (
        <>
          <Editable
            editing={ editing }
            onEditChange={ (detail) => {
              onEditChange(detail);
              setEditing(detail.editing);
            }}>
            <EditableDisplay>Label</EditableDisplay>
            <EditableInput><input /></EditableInput>
            <EditableEditTrigger />
          </Editable>
          <button onClick={ () => setEditing(false) }>Close</button>
        </>
      );
    }

    it('should call onEditChange once per change, with an inline handler', () => {
      const onEditChange = jest.fn();
      render(<Controlled onEditChange={ onEditChange } />);

      act(() => fireEvent.click(screen.getByLabelText('Edit')));

      expect(onEditChange.mock.calls).toEqual([[{ editing: true }]]);
    });

    it('should close when the parent sets editing to false, and open again on the trigger', () => {
      const onEditChange = jest.fn();
      render(<Controlled onEditChange={ onEditChange } />);

      act(() => fireEvent.click(screen.getByLabelText('Edit')));
      act(() => fireEvent.click(screen.getByText('Close')));

      expect(isInputShown()).toBe(false);

      act(() => fireEvent.click(screen.getByLabelText('Edit')));

      expect(isInputShown()).toBe(true);
      expect(onEditChange.mock.calls).toEqual([[{ editing: true }], [{ editing: true }]]);
    });
  });

  describe('asChild trigger', () => {
    it('should open the field and call the onClick of the child', () => {
      const onClick = jest.fn();
      render(
        <Editable>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          <EditableEditTrigger asChild>
            <button onClick={ onClick }>Change</button>
          </EditableEditTrigger>
        </Editable>,
      );

      act(() => fireEvent.click(screen.getByText('Change')));

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(isInputShown()).toBe(true);
    });
  });

  describe('uncontrolled', () => {
    it('should call onEditChange when the trigger opens it, not on mount', () => {
      const onEditChange = jest.fn();
      render(
        <Editable onEditChange={ onEditChange }>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          <EditableEditTrigger />
        </Editable>,
      );

      expect(onEditChange).not.toHaveBeenCalled();

      act(() => fireEvent.click(screen.getByLabelText('Edit')));

      expect(onEditChange.mock.calls).toEqual([[{ editing: true }]]);
      expect(isInputShown()).toBe(true);
    });

    // The documentation asks the integrator to focus the field: onEditChange must find it there.
    it('should call onEditChange once the field is rendered', () => {
      const shown: boolean[] = [];
      render(
        <Editable onEditChange={ () => shown.push(isInputShown()) }>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          <EditableEditTrigger />
        </Editable>,
      );

      act(() => fireEvent.click(screen.getByLabelText('Edit')));

      expect(shown).toEqual([true]);
    });
  });
});
