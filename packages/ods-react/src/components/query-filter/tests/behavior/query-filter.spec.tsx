/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render, screen } from '@testing-library/react';
import { QueryFilter, QueryFilterClear, QueryFilterTags } from '../../src';

const filterProperty = {
  label: 'Properties',
  options: [{ label: 'States', value: 'states' }],
};

const filterOption = {
  states: {
    operator: { label: 'Operators', options: [{ label: 'equals', value: '=' }] },
    value: { label: 'Values', options: [{ label: 'Running', value: 'running' }] },
  },
};

describe('QueryFilter behavior', () => {
  describe('clear with its own onClick', () => {
    it('should remove the tags and call the onClick of the clear button', () => {
      const onClick = jest.fn();
      render(
        <QueryFilter
          defaultValue={ [['states', '=', 'running']] }
          filterOption={ filterOption }
          filterProperty={ filterProperty }>
          <QueryFilterTags />
          <QueryFilterClear onClick={ onClick }>Clear filters</QueryFilterClear>
        </QueryFilter>,
      );

      expect(document.querySelectorAll('[data-ods="tag"]')).toHaveLength(1);

      act(() => fireEvent.click(screen.getByText('Clear filters')));

      expect(onClick).toHaveBeenCalledTimes(1);
      expect(document.querySelectorAll('[data-ods="tag"]')).toHaveLength(0);
    });
  });
});
