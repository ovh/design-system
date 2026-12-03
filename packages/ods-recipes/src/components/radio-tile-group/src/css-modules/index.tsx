import { FormField, FormFieldHelper, FormFieldLabel, Radio, RadioControl, RadioGroup, RadioLabel, TEXT_PRESET, Text, Tile } from '@ovhcloud/ods-react';
import { type JSX, useId, useState } from 'react';
import style from './index.module.scss';

// Replace these options with your own.
const OPTIONS = [
  { description: 'See the projects, their resources and their settings.', label: 'Viewer', value: 'viewer' },
  { description: 'Create, change and delete resources.', label: 'Editor', value: 'editor' },
  { description: 'Edit resources, invite people and give them a role.', label: 'Administrator', value: 'administrator' },
  { description: 'Everything, billing included.', disabled: true, label: 'Owner', value: 'owner' },
];

const RadioTileGroup = (): JSX.Element => {
  const [value, setValue] = useState('viewer');
  const id = useId();
  const helperId = `${id}-helper`;

  return (
    <FormField className={ style['radio-tile-group'] }>
      <FormFieldLabel>
        Role
      </FormFieldLabel>

      <RadioGroup
        className={ style['radio-tile-group__tiles'] }
        name="role"
        onValueChange={ (detail) => setValue(detail.value ?? '') }
        value={ value }>
        {
          // The Tile only draws the state: the Radio holds it, so both take disabled, and selected follows the group value.
          OPTIONS.map((option) => (
            <Tile
              disabled={ option.disabled }
              key={ option.value }
              selected={ value === option.value }>
              { /* The Radio root hands aria-describedby to the input, RadioControl would keep it on the dot. It replaces the FormField description, so it lists the helper. */ }
              <Radio
                aria-describedby={ `${id}-${option.value} ${helperId}` }
                className={ style['radio-tile-group__tiles__option'] }
                disabled={ option.disabled }
                value={ option.value }>
                <RadioControl />

                <RadioLabel>
                  <Text
                    as="span"
                    preset={ TEXT_PRESET.label }>
                    { option.label }
                  </Text>
                </RadioLabel>

                <Text
                  className={ style['radio-tile-group__tiles__option__description'] }
                  id={ `${id}-${option.value}` }
                  preset={ TEXT_PRESET.small }>
                  { option.description }
                </Text>
              </Radio>
            </Tile>
          ))
        }
      </RadioGroup>

      <FormFieldHelper id={ helperId }>
        <Text preset={ TEXT_PRESET.caption }>
          The Owner role cannot be given: an account has a single owner.
        </Text>
      </FormFieldHelper>
    </FormField>
  );
};

export {
  RadioTileGroup,
};
