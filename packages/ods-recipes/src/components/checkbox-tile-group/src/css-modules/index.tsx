import { Checkbox, CheckboxControl, CheckboxGroup, CheckboxLabel, FormField, FormFieldHelper, FormFieldLabel, TEXT_PRESET, Text, Tile } from '@ovhcloud/ods-react';
import { type JSX, useId, useState } from 'react';
import style from './index.module.scss';

// Replace these options with your own.
const OPTIONS = [
  { description: 'See the projects, their resources and their settings.', label: 'Read', value: 'read' },
  { description: 'Create, change and delete resources.', label: 'Write', value: 'write' },
  { description: 'Invite people and give them a role.', label: 'Manage users', value: 'users' },
  { description: 'See the invoices and change the means of payment.', disabled: true, label: 'Billing', value: 'billing' },
];

const CheckboxTileGroup = (): JSX.Element => {
  const [value, setValue] = useState(['read']);
  const id = useId();
  const helperId = `${id}-helper`;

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
          // The Tile only draws the state: the Checkbox holds it, so both take disabled, and selected follows the group value.
          OPTIONS.map((option) => (
            <Tile
              disabled={ option.disabled }
              key={ option.value }
              selected={ value.includes(option.value) }>
              <Checkbox
                className={ style['checkbox-tile-group__tiles__option'] }
                disabled={ option.disabled }
                value={ option.value }>
                { /* CheckboxControl hands aria-describedby to the input, the Checkbox root would keep it on the label. It replaces the FormField description, so it lists the helper. */ }
                <CheckboxControl aria-describedby={ `${id}-${option.value} ${helperId}` } />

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

      <FormFieldHelper id={ helperId }>
        <Text preset={ TEXT_PRESET.caption }>
          Billing is kept for the owner of the account.
        </Text>
      </FormFieldHelper>
    </FormField>
  );
};

export {
  CheckboxTileGroup,
};
