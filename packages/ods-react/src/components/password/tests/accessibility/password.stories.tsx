import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { Password } from '../../src';

export default {
  component: Password,
  title: 'Tests accessibility',
};

export const Clearable = () => (
  <FormField>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Password
      clearable
      defaultValue="Clearable" />
  </FormField>
);

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Password />
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Password disabled />
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Password defaultValue="short" />

    <FormFieldError>
      The password must be at least 8 characters long.
    </FormFieldError>
  </FormField>
);

export const Loading = () => (
  <FormField>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Password loading />
  </FormField>
);

export const ReadOnly = () => (
  <FormField>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Password
      defaultValue="Readonly"
      readOnly />
  </FormField>
);
