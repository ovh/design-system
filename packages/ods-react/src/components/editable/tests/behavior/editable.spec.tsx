/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { type JSX, useState } from 'react';
import { Editable, EditableCancelTrigger, EditableDisplay, EditableEditTrigger, type EditableEditingChangeDetail, EditableInput, EditableSubmitTrigger } from '../../src';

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

  describe('trigger with its own onClick', () => {
    it('should open the field, call onEditChange and the onClick of the trigger', () => {
      const onClick = jest.fn();
      const onEditChange = jest.fn();
      render(
        <Editable onEditChange={ onEditChange }>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          <EditableEditTrigger onClick={ onClick } />
        </Editable>,
      );

      act(() => fireEvent.click(screen.getByLabelText('Edit')));

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(onEditChange.mock.calls).toEqual([[{ editing: true }]]);
      expect(isInputShown()).toBe(true);
    });

    it('should open the field when the onClick is set on an asChild trigger', () => {
      const onClick = jest.fn();
      render(
        <Editable>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          { /* @ts-expect-error onClick is only typed on the Button variant, but it is passed on */ }
          <EditableEditTrigger asChild onClick={ onClick }>
            <button>Change</button>
          </EditableEditTrigger>
        </Editable>,
      );

      act(() => fireEvent.click(screen.getByText('Change')));

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(isInputShown()).toBe(true);
    });

    it('should not open the field when the onClick of the trigger prevents the default', () => {
      render(
        <Editable>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          <EditableEditTrigger onClick={ (event) => event.preventDefault() } />
        </Editable>,
      );

      act(() => fireEvent.click(screen.getByLabelText('Edit')));

      expect(isInputShown()).toBe(false);
    });

    it('should submit and cancel, and call the onClick of each trigger', () => {
      const onCancel = jest.fn();
      const onCancelClick = jest.fn();
      const onSubmit = jest.fn();
      const onSubmitClick = jest.fn();
      render(
        <Editable defaultEditing onCancel={ onCancel } onSubmit={ onSubmit }>
          <EditableDisplay>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
          <EditableEditTrigger />
          <EditableSubmitTrigger onClick={ onSubmitClick } />
          <EditableCancelTrigger onClick={ onCancelClick } />
        </Editable>,
      );

      act(() => fireEvent.click(screen.getByLabelText('Submit')));

      expect(onSubmitClick).toHaveBeenCalledTimes(1);
      expect(onSubmit).toHaveBeenCalledTimes(1);
      expect(isInputShown()).toBe(false);

      act(() => fireEvent.click(screen.getByLabelText('Edit')));
      act(() => fireEvent.click(screen.getByLabelText('Cancel')));

      expect(onCancelClick).toHaveBeenCalledTimes(1);
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(isInputShown()).toBe(false);
    });
  });

  describe('display with its own onDoubleClick', () => {
    it('should open the field and call the onDoubleClick of the display', () => {
      const onDoubleClick = jest.fn();
      render(
        <Editable>
          <EditableDisplay onDoubleClick={ onDoubleClick }>Label</EditableDisplay>
          <EditableInput><input /></EditableInput>
        </Editable>,
      );

      act(() => fireEvent.doubleClick(screen.getByText('Label')));

      expect(onDoubleClick).toHaveBeenCalledTimes(1);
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
