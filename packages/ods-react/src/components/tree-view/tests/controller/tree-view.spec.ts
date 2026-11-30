import { type KeyboardEvent } from 'react';
import { getNodeAriaChecked, getNodeCheckedDataState, normalizeSelectedOnChange, toggleNodeCheckboxOnSpace, withoutVendorAttributes } from '../../src/controller/tree-view';

describe('TreeView controller', () => {
  describe('getNodeAriaChecked', () => {
    it('should return the aria-checked value of each checked state', () => {
      expect(getNodeAriaChecked(true)).toBe('true');
      expect(getNodeAriaChecked(false)).toBe('false');
      expect(getNodeAriaChecked('indeterminate')).toBe('mixed');
    });
  });

  describe('getNodeCheckedDataState', () => {
    it('should return the data-state value of each checked state', () => {
      expect(getNodeCheckedDataState(true)).toBe('checked');
      expect(getNodeCheckedDataState(false)).toBe('unchecked');
      expect(getNodeCheckedDataState('indeterminate')).toBe('indeterminate');
    });
  });

  describe('normalizeSelectedOnChange', () => {
    it('should return array when multiple and selected is string', () => {
      expect(normalizeSelectedOnChange('a', true)).toEqual(['a']);
    });

    it('should return first element when single and selected is array', () => {
      expect(normalizeSelectedOnChange(['a', 'b'], false)).toBe('a');
    });

    it('should return array when multiple and selected is array', () => {
      expect(normalizeSelectedOnChange(['a', 'b'], true)).toEqual(['a', 'b']);
    });
  });

  describe('toggleNodeCheckboxOnSpace', () => {
    function press(key: string, multiple: boolean, isDisabled: boolean): { click: jest.Mock, event: KeyboardEvent<Element> } {
      const click = jest.fn();
      const event = { key, preventDefault: jest.fn(), stopPropagation: jest.fn() } as unknown as KeyboardEvent<Element>;
      toggleNodeCheckboxOnSpace(event, multiple, isDisabled, { current: { click } as unknown as HTMLSpanElement });
      return { click, event };
    }

    it('should click the checkbox of a multiple tree on Space, and keep the key from the tree', () => {
      const { click, event } = press(' ', true, false);

      expect(click).toHaveBeenCalledTimes(1);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(event.stopPropagation).toHaveBeenCalled();
    });

    it('should leave the other keys to the tree', () => {
      const { click, event } = press('Enter', true, false);

      expect(click).not.toHaveBeenCalled();
      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should do nothing in a single selection tree or on a disabled node', () => {
      expect(press(' ', false, false).click).not.toHaveBeenCalled();
      expect(press(' ', true, true).click).not.toHaveBeenCalled();
    });
  });

  describe('withoutVendorAttributes', () => {
    it('should map each attribute to null', () => {
      expect(withoutVendorAttributes('aria-level', 'aria-selected')).toEqual({
        'aria-level': null,
        'aria-selected': null,
      });
    });
  });
});

