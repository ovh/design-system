import { FormField, FormFieldLabel } from '../../../form-field/src';
import { Combobox, ComboboxContent, ComboboxControl } from '../../src';

export default {
  component: Combobox,
  title: 'Tests accessibility',
};

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Cherry', value: 'cherry' },
];

const groupedItems = [
  {
    label: 'Fruits',
    options: [
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
    ],
  },
  {
    label: 'Vegetables',
    options: [
      { label: 'Carrot', value: 'carrot' },
    ],
  },
];

export const Group = () => (
  <FormField>
    <FormFieldLabel>Fruit</FormFieldLabel>
    <Combobox items={ groupedItems }>
      <ComboboxControl />
      <ComboboxContent createPortal={ false } />
    </Combobox>
  </FormField>
);

export const Multiple = () => (
  <FormField>
    <FormFieldLabel>Fruit</FormFieldLabel>
    <Combobox
      items={ items }
      multiple>
      <ComboboxControl />
      <ComboboxContent createPortal={ false } />
    </Combobox>
  </FormField>
);

export const Single = () => (
  <FormField>
    <FormFieldLabel>Fruit</FormFieldLabel>
    <Combobox items={ items }>
      <ComboboxControl />
      <ComboboxContent createPortal={ false } />
    </Combobox>
  </FormField>
);
