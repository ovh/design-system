import { FormField, FormFieldLabel } from '../../../form-field/src';
import { QueryFilter, QueryFilterClear, QueryFilterContent, QueryFilterControl, QueryFilterTags } from '../../src';

export default {
  component: QueryFilter,
  title: 'Tests accessibility',
};

const filterProperty = {
  label: 'Properties',
  options: [{ label: 'States', value: 'states' }],
};

const filterOption = {
  states: {
    operator: {
      label: 'Operators',
      options: [{ label: 'equals', value: '=' }],
    },
    value: {
      label: 'State Values',
      options: [
        { label: 'Running', value: 'running' },
        { label: 'Stopped', value: 'stopped' },
      ],
    },
  },
};

export const AriaLabel = () => (
  <QueryFilter
    filterOption={ filterOption }
    filterProperty={ filterProperty }>
    <QueryFilterControl aria-label="Filter instances" />

    <QueryFilterContent />

    <QueryFilterTags />
  </QueryFilter>
);

export const InFormField = () => (
  <FormField>
    <FormFieldLabel>
      Filter instances:
    </FormFieldLabel>

    <QueryFilter
      filterOption={ filterOption }
      filterProperty={ filterProperty }>
      <QueryFilterControl />

      <QueryFilterContent />

      <QueryFilterTags />
    </QueryFilter>
  </FormField>
);

export const Open = () => (
  <QueryFilter
    defaultOpen
    filterOption={ filterOption }
    filterProperty={ filterProperty }>
    <QueryFilterControl aria-label="Filter instances" />

    <QueryFilterContent />

    <QueryFilterTags />
  </QueryFilter>
);

export const WithTags = () => (
  <QueryFilter
    defaultValue={ [['states', '=', 'running']] }
    filterOption={ filterOption }
    filterProperty={ filterProperty }>
    <QueryFilterControl aria-label="Filter instances" />

    <QueryFilterContent />

    <QueryFilterTags />

    <QueryFilterClear>
      Clear all
    </QueryFilterClear>
  </QueryFilter>
);
