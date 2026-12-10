import { Input } from '../../../input/src';
import { Textarea } from '../../../textarea/src';
import { FormField, FormFieldError, FormFieldHelper, FormFieldLabel, FormFieldLabelSubLabel } from '../../src';

export default {
  component: FormField,
  title: 'Tests accessibility',
};

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Login:
    </FormFieldLabel>

    <Input name="input" />

    <FormFieldHelper>
      Username or email address
    </FormFieldHelper>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>
      Login:
    </FormFieldLabel>

    <Input name="input" />

    <FormFieldHelper>
      Username or email address
    </FormFieldHelper>

    <FormFieldError>
      This field is required
    </FormFieldError>
  </FormField>
);

export const SubLabel = () => (
  <FormField>
    <FormFieldLabel>
      Description
      <FormFieldLabelSubLabel>- mandatory</FormFieldLabelSubLabel>
    </FormFieldLabel>

    <Textarea name="textarea" />
  </FormField>
);
