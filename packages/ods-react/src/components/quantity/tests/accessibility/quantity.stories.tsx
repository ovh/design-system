import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { Quantity, QuantityControl, QuantityInput } from '../../src';

export default {
  component: Quantity,
  title: 'Tests accessibility',
};

export const Default = () => (
  <FormField>
    <FormFieldLabel>
      Number of CPUs:
    </FormFieldLabel>

    <Quantity
      defaultValue="0"
      max={ 10 }
      min={ 0 }>
      <QuantityControl>
        <QuantityInput />
      </QuantityControl>
    </Quantity>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>
      Number of CPUs:
    </FormFieldLabel>

    <Quantity
      defaultValue="2"
      disabled>
      <QuantityControl>
        <QuantityInput />
      </QuantityControl>
    </Quantity>
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>
      Number of CPUs:
    </FormFieldLabel>

    <Quantity
      defaultValue="12"
      max={ 10 }
      min={ 0 }>
      <QuantityControl>
        <QuantityInput />
      </QuantityControl>
    </Quantity>

    <FormFieldError>
      The number of CPUs cannot exceed 10.
    </FormFieldError>
  </FormField>
);

export const ReadOnly = () => (
  <FormField>
    <FormFieldLabel>
      Number of CPUs:
    </FormFieldLabel>

    <Quantity
      defaultValue="2"
      readOnly>
      <QuantityControl>
        <QuantityInput />
      </QuantityControl>
    </Quantity>
  </FormField>
);
