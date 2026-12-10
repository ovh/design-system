import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { INPUT_I18N } from '../../../input/src';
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

export const Clearable = () => (
  <FormField>
    <FormFieldLabel>Favorite fruit</FormFieldLabel>

    <Combobox
      defaultValue={ ['banana'] }
      i18n={{ [INPUT_I18N.clearButton]: 'Clear favorite fruit selection' }}
      items={ items }>
      <ComboboxControl clearable />
      <ComboboxContent />
    </Combobox>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Favorite fruit</FormFieldLabel>

    <Combobox
      disabled
      items={ items }>
      <ComboboxControl />
      <ComboboxContent />
    </Combobox>
  </FormField>
);

export const Group = () => (
  <FormField>
    <FormFieldLabel>Favorite food</FormFieldLabel>

    <Combobox items={ groupedItems }>
      <ComboboxControl />
      <ComboboxContent createPortal={ false } />
    </Combobox>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>Favorite fruit</FormFieldLabel>

    <Combobox items={ items }>
      <ComboboxControl />
      <ComboboxContent />
    </Combobox>

    <FormFieldError>Select a fruit.</FormFieldError>
  </FormField>
);

export const Multiple = () => (
  <FormField>
    <FormFieldLabel>Favorite fruits</FormFieldLabel>

    <Combobox
      items={ items }
      multiple>
      <ComboboxControl />
      <ComboboxContent createPortal={ false } />
    </Combobox>
  </FormField>
);

export const OpenGroup = () => (
  <FormField>
    <FormFieldLabel>Favorite food</FormFieldLabel>

    <Combobox
      defaultOpen
      items={ groupedItems }>
      <ComboboxControl />
      <ComboboxContent />
    </Combobox>
  </FormField>
);

export const OpenMultiple = () => (
  <FormField>
    <FormFieldLabel>Favorite fruits</FormFieldLabel>

    <Combobox
      defaultOpen
      defaultValue={ ['apple'] }
      items={ items }
      multiple>
      <ComboboxControl />
      <ComboboxContent />
    </Combobox>
  </FormField>
);

export const Single = () => (
  <FormField>
    <FormFieldLabel>Favorite fruit</FormFieldLabel>

    <Combobox items={ items }>
      <ComboboxControl />
      <ComboboxContent createPortal={ false } />
    </Combobox>
  </FormField>
);
