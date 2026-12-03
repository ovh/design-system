import { Checkbox, CheckboxControl, CheckboxGroup, CheckboxLabel, FormField, FormFieldLabel, TEXT_PRESET, Text, Tile } from '@ovhcloud/ods-react';
import { type JSX, useId, useState } from 'react';
import style from './index.module.scss';

// Replace these options with your own.
const OPTIONS = [
  { description: 'See the projects, their resources and their settings.', label: 'Read', value: 'read' },
  { description: 'Create, change and delete resources.', label: 'Write', value: 'write' },
  { description: 'Invite people and give them a role.', label: 'Manage users', value: 'users' },
  { description: 'See the invoices and change the means of payment. Only the owner of the account has it.', disabled: true, label: 'Billing', value: 'billing' },
];

const CheckboxTileGroup = (): JSX.Element => {
  const [value, setValue] = useState(['read']);
  // aria-describedby goes on CheckboxControl, which hands it to the input: a Radio takes it on its root instead.
  const id = useId();

  return (
    <FormField className={ style['checkbox-tile-group'] }>
      <FormFieldLabel>
        Rights of the role
      </FormFieldLabel>

      <CheckboxGroup
        className={ style['checkbox-tile-group__tiles'] }
        name="rights"
        onValueChange={ setValue }
        value={ value }>
        {
          OPTIONS.map((option) => (
            <Tile
              disabled={ option.disabled }
              key={ option.value }
              selected={ value.includes(option.value) }>
              <Checkbox
                className={ style['checkbox-tile-group__tiles__option'] }
                disabled={ option.disabled }
                value={ option.value }>
                <CheckboxControl aria-describedby={ `${id}-${option.value}` } />

                <CheckboxLabel>
                  <Text
                    as="span"
                    preset={ TEXT_PRESET.label }>
                    { option.label }
                  </Text>
                </CheckboxLabel>

                <Text
                  className={ style['checkbox-tile-group__tiles__option__description'] }
                  id={ `${id}-${option.value}` }
                  preset={ TEXT_PRESET.small }>
                  { option.description }
                </Text>
              </Checkbox>
            </Tile>
          ))
        }
      </CheckboxGroup>
    </FormField>
  );
};

export {
  CheckboxTileGroup,
};
