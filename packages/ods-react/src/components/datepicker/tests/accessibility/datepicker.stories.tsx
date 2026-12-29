import { FormField, FormFieldHelper, FormFieldLabel } from '../../../form-field/src';
import { INPUT_I18N } from '../../../input/src';
import { TEXT_PRESET, Text } from '../../../text/src';
import { DATEPICKER_I18N, Datepicker, DatepickerContent, DatepickerControl } from '../../src';

export default {
  component: Datepicker,
  title: 'Tests accessibility',
};

export const BrowserLanguage = () => (
  <Datepicker
    defaultOpen
    defaultValue={ new Date(2026, 8, 15) }>
    <DatepickerControl />
    <DatepickerContent createPortal={ false } />
  </Datepicker>
);

export const Clearable = () => (
  <FormField>
    <FormFieldLabel>Start date</FormFieldLabel>

    <Datepicker
      defaultValue={ new Date(2026, 8, 15) }
      i18n={{ [INPUT_I18N.clearButton]: 'Clear date' }}>
      <DatepickerControl clearable />
      <DatepickerContent />
    </Datepicker>
  </FormField>
);

export const DateFormat = () => (
  <FormField>
    <FormFieldLabel>Start date</FormFieldLabel>

    <Datepicker
      dateFormatter={ ({ date }) => [
        String(date.getDate()).padStart(2, '0'),
        String(date.getMonth() + 1).padStart(2, '0'),
        date.getFullYear(),
      ].join('-') }>
      <DatepickerControl placeholder="DD-MM-YYYY" />
      <DatepickerContent />
    </Datepicker>

    <FormFieldHelper>
      <Text preset={ TEXT_PRESET.caption }>
        Expected format: DD-MM-YYYY
      </Text>
    </FormFieldHelper>
  </FormField>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Start date</FormFieldLabel>

    <Datepicker disabled>
      <DatepickerControl />
      <DatepickerContent />
    </Datepicker>
  </FormField>
);

export const French = () => (
  <FormField>
    <FormFieldLabel>Date de début</FormFieldLabel>

    <Datepicker
      defaultOpen
      defaultValue={ new Date(2026, 8, 15) }
      disabledDates={ [new Date(2026, 8, 16)] }
      locale="fr">
      <DatepickerControl />
      <DatepickerContent createPortal={ false } />
    </Datepicker>
  </FormField>
);

export const RegionalLocale = () => (
  <FormField>
    <FormFieldLabel>Startdatum</FormFieldLabel>

    <Datepicker
      defaultOpen
      defaultValue={ new Date(2026, 8, 15) }
      locale="de-DE">
      <DatepickerControl />
      <DatepickerContent createPortal={ false } />
    </Datepicker>
  </FormField>
);

export const OverriddenLabel = () => (
  <FormField>
    <FormFieldLabel>Date de début</FormFieldLabel>

    <Datepicker
      defaultOpen
      defaultValue={ new Date(2026, 8, 15) }
      i18n={{ [DATEPICKER_I18N.nextMonthButton]: 'Go to next month' }}
      locale="fr">
      <DatepickerControl />
      <DatepickerContent createPortal={ false } />
    </Datepicker>
  </FormField>
);
