import { useState } from 'react';
import { FormField, FormFieldError, FormFieldLabel } from '../../../form-field/src';
import { TEXT_PRESET, Text } from '../../../text/src';
import { Range } from '../../src';

export default {
  component: Range,
  title: 'Tests accessibility',
};

// One label per thumb: jsx-a11y/aria-proptypes only checks literals, and expects a string.
const DUAL_LABELLED_BY = ['range-label', 'range-sublabel'];
const RATING_LABEL = ['Rating'];

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range
      defaultValue={ [50] }
      disabled />
  </FormField>
);

export const DisabledWithTicks = () => (
  <FormField>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range
      defaultValue={ [50] }
      disabled
      ticks={ [{ label: 'Low', value: 0 }, { label: 'High', value: 100 }] } />
  </FormField>
);

export const DualWithSubLabel = () => {
  const [values, setValues] = useState([30, 70]);

  return (
    <FormField>
      <FormFieldLabel id="range-label">Price range</FormFieldLabel>

      <Text
        aria-live="polite"
        id="range-sublabel"
        preset={ TEXT_PRESET.caption }>
        Selected values: { values[0] } - { values[1] }€
      </Text>

      <Range
        aria-labelledby={ DUAL_LABELLED_BY }
        onDragging={ ({ value }) => setValues(value) }
        value={ values } />
    </FormField>
  );
};

export const Enabled = () => (
  <FormField>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range defaultValue={ [50] } />
  </FormField>
);

export const Invalid = () => (
  <FormField invalid>
    <FormFieldLabel>Volume</FormFieldLabel>

    <Range defaultValue={ [95] } />

    <FormFieldError>The volume cannot exceed 90.</FormFieldError>
  </FormField>
);

export const TicksLabels = () => (
  <Range
    aria-label={ RATING_LABEL }
    displayBounds={ false }
    displayTooltip={ false }
    max={ 5 }
    min={ 1 }
    ticks={ [
      { label: 'Very Poor', value: 1 },
      { label: 'Poor', value: 2 },
      { label: 'Average', value: 3 },
      { label: 'Good', value: 4 },
      { label: 'Excellent', value: 5 },
    ] } />
);
