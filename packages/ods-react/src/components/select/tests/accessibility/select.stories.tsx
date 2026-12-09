import { FormField, FormFieldLabel } from '../../../form-field/src';
import { Select, SelectContent, SelectControl } from '../../src';

export default {
  component: Select,
  title: 'Tests accessibility',
};

const pets = [
  { label: 'Dog', value: 'dog' },
  { label: 'Cat', value: 'cat' },
  { disabled: true, label: 'Parrot', value: 'parrot' },
];

const groupedPets = [
  {
    label: 'Mammals',
    options: [
      { label: 'Dog', value: 'dog' },
      { label: 'Cat', value: 'cat' },
    ],
  },
  {
    disabled: true,
    label: 'Birds',
    options: [
      { label: 'Parrot', value: 'parrot' },
      { label: 'Canary', value: 'canary' },
    ],
  },
];

export const disabledGroup = () => (
  <FormField>
    <FormFieldLabel>Pet</FormFieldLabel>

    <Select
      defaultOpen
      items={ groupedPets }>
      <SelectControl />
      <SelectContent createPortal={ false } />
    </Select>
  </FormField>
);

export const disabledGroupClosed = () => (
  <FormField>
    <FormFieldLabel>Pet</FormFieldLabel>

    <Select items={ groupedPets }>
      <SelectControl />
      <SelectContent createPortal={ false } />
    </Select>
  </FormField>
);

export const multiple = () => (
  <FormField>
    <FormFieldLabel>Pets</FormFieldLabel>

    <Select
      defaultOpen
      defaultValue={ ['dog'] }
      items={ pets }
      multiple>
      <SelectControl />
      <SelectContent createPortal={ false } />
    </Select>
  </FormField>
);
