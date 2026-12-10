import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { INPUT_I18N, INPUT_TYPE, Input } from '../../src';

export default {
  component: Input,
  title: 'Tests accessibility',
};

export const Content = () => (
  <FormField>
    <FormFieldLabel>
      Weight:
    </FormFieldLabel>

    <Input
      aria-describedby="weight-unit"
      defaultValue="42"
      endContent={ <span id="weight-unit">kg</span> } />
  </FormField>
);

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Name:
    </FormFieldLabel>

    <Input />
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>
      Name:
    </FormFieldLabel>

    <Input
      defaultValue="John Doe"
      disabled />
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>
      Name:
    </FormFieldLabel>

    <Input />

    <FormFieldError>
      This field is required
    </FormFieldError>
  </FormField>
);

export const Loading = () => (
  <FormField>
    <FormFieldLabel>
      Name:
    </FormFieldLabel>

    <Input
      defaultValue="John Doe"
      loading />
  </FormField>
);

export const Masked = () => (
  <FormField>
    <FormFieldLabel>
      Password:
    </FormFieldLabel>

    <Input
      defaultValue="secret"
      maskOption={{ enable: true }} />
  </FormField>
);

export const ReadOnly = () => (
  <FormField>
    <FormFieldLabel>
      Name:
    </FormFieldLabel>

    <Input
      defaultValue="John Doe"
      readOnly />
  </FormField>
);

export const Search = () => (
  <FormField>
    <FormFieldLabel>
      Search:
    </FormFieldLabel>

    <Input
      clearable
      defaultValue="my search"
      i18n={{
        [INPUT_I18N.clearButton]: 'Clear current search',
        [INPUT_I18N.searchButton]: 'Search in database',
      }}
      type={ INPUT_TYPE.search } />
  </FormField>
);
