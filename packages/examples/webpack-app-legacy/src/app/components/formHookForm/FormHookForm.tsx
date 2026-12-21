import {
  BUTTON_EMPHASIS, Button,
  Checkbox, CheckboxControl, CheckboxGroup, CheckboxLabel,
  Combobox, ComboboxContent, ComboboxControl,
  Datepicker, DatepickerControl, DatepickerContent,
  FormField, FormFieldError, FormFieldHelper, FormFieldLabel,
  Input,
  Password,
  PhoneNumber, PhoneNumberControl, type PhoneNumberCountryIsoCode, PhoneNumberCountryList,
  Quantity, QuantityControl, QuantityInput,
  Radio, RadioControl, RadioLabel, RadioGroup,
  Range,
  Select, SelectContent, SelectControl,
  Textarea,
  Timepicker, TimepickerControl,
} from '@ovhcloud/ods-react';
import React, { type ReactElement, useRef, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import styles from './formHookForm.scss';

type FormData = {
  checkboxAlone: string,
  checkboxGroup: string[],
  combobox: string[],
  datepicker: Date,
  input: string,
  password: string,
  phoneNumber: string,
  quantity: string,
  radioGroup: string,
  range: number,
  select: string,
  textarea: string,
  timepicker: string,
}

const defaultValue: FormData = {
  checkboxAlone: 'checkbox alone',
  checkboxGroup: ['grouped checkbox 1'],
  combobox: ['apple'],
  datepicker: new Date(),
  input: 'default input',
  password: 'default password',
  phoneNumber: '',
  quantity: '42',
  radioGroup: '',
  range: 50,
  select: 'cat',
  textarea: 'default textarea',
  timepicker: '',
};

function FormHookForm(): ReactElement {
  const {
    clearErrors,
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
    setError,
    setValue,
  } = useForm<FormData>({
    defaultValues: defaultValue,
    mode: 'onBlur',
  });
  const [areAllRequired, setAreAllRequired] = useState(false);
  const [phoneNumberCountry, setPhoneNumberCountry] = useState<PhoneNumberCountryIsoCode>('fr');
  const phoneNumberInput = useRef(defaultValue.phoneNumber);
  const [phoneNumberKey, setPhoneNumberKey] = useState(0);

  function updatePhoneNumber(isNumberValid: boolean, parsingError?: string): void {
    if (isNumberValid || (!areAllRequired && !phoneNumberInput.current)) {
      setValue('phoneNumber', phoneNumberInput.current);
      clearErrors('phoneNumber');
    } else {
      setError('phoneNumber', { message: parsingError });
    }
  }

  // The Phone Number keeps its own input state, so it is mounted again to forget the typed number.
  function onReset(): void {
    reset(defaultValue);
    phoneNumberInput.current = defaultValue.phoneNumber;
    setPhoneNumberCountry('fr');
    setPhoneNumberKey((key) => key + 1);
  }

  function onSubmit(data: FormData): void {
    console.log('-- submit --')
    console.log(data)
  }

  function onAllRequiredToggle() {
    setAreAllRequired(() => !areAllRequired);
  }

  return (
    <form
      className={ styles['form-hook-form'] }
      onSubmit={ handleSubmit(onSubmit) }>
      <div>
        <h1>Hook Form</h1>

        <button onClick={ onAllRequiredToggle }
                type="button">
          Toggle All Required
        </button>
      </div>

      <p>
        Current configuration:
        <br />
        - All fields required: { areAllRequired.toString() }
      </p>

      <FormField invalid={ !!errors.checkboxAlone }>
        <Checkbox
          defaultChecked={ !!defaultValue.checkboxAlone }
          value={ defaultValue.checkboxAlone }
          { ...register('checkboxAlone', {
            required: areAllRequired,
          })}>
          <CheckboxControl />

          <CheckboxLabel>
            Checkbox alone
          </CheckboxLabel>
        </Checkbox>

        <FormFieldHelper>
          This is an checkbox to check
        </FormFieldHelper>

        <FormFieldError>
          Error while checking checkbox
        </FormFieldError>
      </FormField>

      <Controller
        control={ control }
        name="checkboxGroup"
        render={ ({ field} ) => (
          <CheckboxGroup
            defaultValue={ defaultValue.checkboxGroup }
            invalid={ !!errors.checkboxGroup }
            onValueChange={ (value) => setValue(field.name, value) }>
            <Checkbox
              required={ areAllRequired }
              value="grouped checkbox 1">
              <CheckboxControl />

              <CheckboxLabel>
                Grouped checkbox 1
              </CheckboxLabel>
            </Checkbox>

            <Checkbox
              required={ areAllRequired }
              value="grouped checkbox 2">
              <CheckboxControl />

              <CheckboxLabel>
                Grouped checkbox 2
              </CheckboxLabel>
            </Checkbox>
          </CheckboxGroup>
        )} />

      <Controller
        control={ control }
        name="combobox"
        render={ ({ field }) => (
          <FormField invalid={ !!errors.combobox }>
            <FormFieldLabel>
              Combobox multiple:
            </FormFieldLabel>

            <Combobox
              defaultValue={ defaultValue.combobox }
              items={[
                { label: 'Apple', value: 'apple' },
                { label: 'Banana', value: 'banana' },
                { label: 'Orange', value: 'orange' },
                { label: 'Pineapple', value: 'pineapple' },
                { label: 'Mango', value: 'mango' },
              ]}
              multiple
              onValueChange={ ({ value }) => {
                console.log('Combobox value changed:', value);
                setValue(field.name, value);
              }}
              >
              <ComboboxControl />
              <ComboboxContent />
            </Combobox>

            <FormFieldHelper>
              This is a combobox with multiple selection
            </FormFieldHelper>

            <FormFieldError>
              Error while selecting items
            </FormFieldError>
          </FormField>
        )} />

      <Controller
        control={ control }
        name="datepicker"
        render={ ({ field} ) => (
          <FormField invalid={ !!errors.datepicker }>
            <FormFieldLabel>
              Datepicker:
            </FormFieldLabel>

            <Datepicker
              defaultValue={ defaultValue.datepicker }
              onValueChange={ ({ value }) => setValue(field.name, value) }
              required={ areAllRequired }>
              <DatepickerControl />

              <DatepickerContent />
            </Datepicker>
          </FormField>
        )} />

      <FormField invalid={ !!errors.input }>
        <FormFieldLabel>
          Input:
        </FormFieldLabel>

        <Input
          clearable
          { ...register('input', {
            required: areAllRequired,
          })} />

        <FormFieldHelper>
          This is an input to fill
        </FormFieldHelper>

        <FormFieldError>
          Error while filling input
        </FormFieldError>
      </FormField>

      <FormField invalid={ !!errors.password }>
        <FormFieldLabel>
          Password:
        </FormFieldLabel>

        <Password
          clearable
          { ...register('password', {
            required: areAllRequired,
          })} />

        <FormFieldHelper>
          This is a password to fill
        </FormFieldHelper>

        <FormFieldError>
          Error while filling password
        </FormFieldError>
      </FormField>

      <Controller
        control={ control }
        name="phoneNumber"
        render={ () => (
          <FormField invalid={ !!errors.phoneNumber }>
            <FormFieldLabel>
              Phone number:
            </FormFieldLabel>

            <PhoneNumber
              country={ phoneNumberCountry }
              defaultValue={ defaultValue.phoneNumber }
              key={ phoneNumberKey }
              onCountryChange={ ({ isNumberValid, value }) => {
                setPhoneNumberCountry(value);
                updatePhoneNumber(isNumberValid);
              }}
              onValueChange={ ({ isNumberValid, parsingError, value }) => {
                phoneNumberInput.current = value;
                updatePhoneNumber(isNumberValid, parsingError);
              }}
              required={ areAllRequired }>
              <PhoneNumberCountryList />

              <PhoneNumberControl clearable />
            </PhoneNumber>

            <FormFieldHelper>
              This is a phone number to fill
            </FormFieldHelper>

            <FormFieldError>
              Error while filling phone number
            </FormFieldError>
          </FormField>
        )} />

      <Controller
        control={ control }
        name="quantity"
        render={ ({ field }) => (
          <FormField invalid={ !!errors.quantity }>
            <FormFieldLabel>
              Quantity:
            </FormFieldLabel>

            <Quantity
              defaultValue={ defaultValue.quantity }
              onValueChange={ ({ value }) => setValue(field.name, value) }
              required={ areAllRequired }>
              <QuantityControl>
                <QuantityInput />
              </QuantityControl>
            </Quantity>

            <FormFieldHelper>
              This is a quantity to fill
            </FormFieldHelper>

            <FormFieldError>
              Error while filling quantity
            </FormFieldError>
          </FormField>
        )} />

      <FormField>
        <Controller
          control={ control }
          name="radioGroup"
          render={ ({ field} ) => (
          <RadioGroup
            defaultValue={ defaultValue.radioGroup }
            onValueChange={ ({ value }) => value && setValue(field.name, value) }>
            <FormFieldLabel>
              Radio Group:
            </FormFieldLabel>

            <Radio
              invalid={ !!errors.radioGroup }
              required={ areAllRequired }
              value="radio 1">
              <RadioControl />

              <RadioLabel>
                Radio 1
              </RadioLabel>
            </Radio>

            <Radio
              invalid={ !!errors.radioGroup }
              required={ areAllRequired }
              value="radio 2">
              <RadioControl />

              <RadioLabel>
                Radio 2
              </RadioLabel>
            </Radio>
          </RadioGroup>
        )} />
      </FormField>

      <Controller
        control={ control }
        name="range"
        render={ ({ field} ) => (
        <FormField invalid={ !!errors.range }>
          <FormFieldLabel>
            Range:
          </FormFieldLabel>

          <Range
            defaultValue={ [defaultValue.range] }
            onValueChange={ ({ value }) => setValue(field.name, value[0]!) } />

          <FormFieldHelper>
            This is a range to fill
          </FormFieldHelper>

          <FormFieldError>
            Error while filling range
          </FormFieldError>
        </FormField>
      )} />

      <FormField invalid={ !!errors.select }>
        <FormFieldLabel>
          Select:
        </FormFieldLabel>

        <Select
          defaultValue={ defaultValue.select }
          items={[
            { label: 'Dog', value:'dog' },
            { label: 'Cat', value:'cat' },
            { label: 'Hamster', value:'hamster' },
            { label: 'Parrot', value:'parrot' },
            { label: 'Spider', value:'spider' },
            { label: 'Goldfish', value:'goldfish' },
          ]}
          { ...register('select', {
            required: areAllRequired,
          })}>
          <SelectControl />

          <SelectContent />
        </Select>

        <FormFieldHelper>
          This is a select to fill
        </FormFieldHelper>

        <FormFieldError>
          Error while filling select
        </FormFieldError>
      </FormField>

      <FormField invalid={ !!errors.textarea }>
        <FormFieldLabel>
          Textarea:
        </FormFieldLabel>

        <Textarea
          { ...register('textarea', {
            required: areAllRequired,
          })} />

        <FormFieldHelper>
          This is a textarea to fill
        </FormFieldHelper>

        <FormFieldError>
          Error while filling textarea
        </FormFieldError>
      </FormField>

      <Controller
        control={ control }
        name="timepicker"
        render={ ({ field }) => (
          <FormField invalid={ !!errors.timepicker }>
            <FormFieldLabel>
              Timepicker:
            </FormFieldLabel>

            <Timepicker
              defaultValue={ defaultValue.timepicker }
              onValueChange={ ({ value }) => setValue(field.name, value) }
              required={ areAllRequired }>
              <TimepickerControl />
            </Timepicker>

            <FormFieldHelper>
              This is a timepicker to fill
            </FormFieldHelper>

            <FormFieldError>
              Error while filling timepicker
            </FormFieldError>
          </FormField>
        )} />

      <p>
        Errors:
        <br />
        {
          Object.entries(errors).map(([key, value]) => (
            <span key={ key }>
              { key }: { value.message }
              <br />
            </span>
          ))
        }
      </p>

      <div>
        <Button
          emphasis="medium"
          onClick={ onReset }
          type="reset">
          Reset button
        </Button>

        <Button emphasis={ BUTTON_EMPHASIS.high } type="submit">
          Submit button
        </Button>
      </div>
    </form>
  );
}

export { FormHookForm };
