import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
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

export const Default = () => (
  <FormField>
    <FormFieldLabel>Pet</FormFieldLabel>

    <Select items={ pets }>
      <SelectControl />
      <SelectContent />
    </Select>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Pet</FormFieldLabel>

    <Select
      defaultValue="dog"
      disabled
      items={ pets }>
      <SelectControl />
      <SelectContent />
    </Select>
  </FormField>
);

export const DisabledGroup = () => (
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

export const DisabledGroupClosed = () => (
  <FormField>
    <FormFieldLabel>Pet</FormFieldLabel>

    <Select items={ groupedPets }>
      <SelectControl />
      <SelectContent createPortal={ false } />
    </Select>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>Pet</FormFieldLabel>

    <Select items={ pets }>
      <SelectControl />
      <SelectContent />
    </Select>

    <FormFieldError>Select a pet to continue.</FormFieldError>
  </FormField>
);

export const Multiple = () => (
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
