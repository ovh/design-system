import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { PhoneNumber, PhoneNumberControl, PhoneNumberCountryList } from '../../src';

export default {
  component: PhoneNumber,
  title: 'Tests accessibility',
};

export const Clearable = () => (
  <FormField>
    <FormFieldLabel>
      Phone number:
    </FormFieldLabel>

    <PhoneNumber
      country="fr"
      defaultValue="06 01 02 03 04">
      <PhoneNumberCountryList />

      <PhoneNumberControl clearable />
    </PhoneNumber>
  </FormField>
);

export const ControlOnly = () => (
  <FormField>
    <FormFieldLabel>
      Phone number:
    </FormFieldLabel>

    <PhoneNumber>
      <PhoneNumberControl />
    </PhoneNumber>
  </FormField>
);

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Phone number:
    </FormFieldLabel>

    <PhoneNumber>
      <PhoneNumberCountryList />

      <PhoneNumberControl />
    </PhoneNumber>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>
      Phone number:
    </FormFieldLabel>

    <PhoneNumber disabled>
      <PhoneNumberCountryList />

      <PhoneNumberControl />
    </PhoneNumber>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>
      Phone number:
    </FormFieldLabel>

    <PhoneNumber
      country="fr"
      defaultValue="06 01">
      <PhoneNumberCountryList />

      <PhoneNumberControl />
    </PhoneNumber>

    <FormFieldError>
      The phone number is not valid.
    </FormFieldError>
  </FormField>
);

export const ReadOnly = () => (
  <FormField>
    <FormFieldLabel>
      Phone number:
    </FormFieldLabel>

    <PhoneNumber
      country="fr"
      defaultValue="06 01 02 03 04"
      readOnly>
      <PhoneNumberCountryList />

      <PhoneNumberControl />
    </PhoneNumber>
  </FormField>
);
