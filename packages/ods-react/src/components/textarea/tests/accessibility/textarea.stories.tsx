import { FormField, FormFieldError, FormFieldHelper, FormFieldLabel } from '../../../form-field/src';
import { Textarea } from '../../src';

export default {
  component: Textarea,
  title: 'Tests accessibility',
};

export const Default = () => (
  <FormField>
    <FormFieldLabel>Description:</FormFieldLabel>

    <Textarea />

    <FormFieldHelper>Enter a brief description</FormFieldHelper>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Description:</FormFieldLabel>

    <Textarea defaultValue="A short description" disabled />
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>Description:</FormFieldLabel>

    <Textarea defaultValue="A description that is far too long" />

    <FormFieldHelper>Enter a brief description</FormFieldHelper>

    <FormFieldError>The description is too long</FormFieldError>
  </FormField>
);

export const ReadOnly = () => (
  <FormField>
    <FormFieldLabel>Description:</FormFieldLabel>

    <Textarea defaultValue="A short description" readOnly />
  </FormField>
);
