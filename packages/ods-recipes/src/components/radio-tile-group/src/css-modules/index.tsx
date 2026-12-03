import { FormField, FormFieldLabel, Radio, RadioControl, RadioGroup, RadioLabel, TEXT_PRESET, Text, Tile } from '@ovhcloud/ods-react';
import { type JSX, useId, useState } from 'react';
import style from './index.module.scss';

// Replace these options with your own.
const OPTIONS = [
  { description: 'See the projects, their resources and their settings.', label: 'Viewer', value: 'viewer' },
  { description: 'Create, change and delete resources.', label: 'Editor', value: 'editor' },
  { description: 'Edit resources, invite people and give them a role.', label: 'Administrator', value: 'administrator' },
  { description: 'Everything, billing included. An account has a single owner.', disabled: true, label: 'Owner', value: 'owner' },
];

const RadioTileGroup = (): JSX.Element => {
  const [value, setValue] = useState('viewer');
  // aria-describedby goes on the Radio root, which hands it to the input: a Checkbox takes it on its CheckboxControl instead.
  const id = useId();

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
          OPTIONS.map((option) => (
            <Tile
              disabled={ option.disabled }
              key={ option.value }
              selected={ value === option.value }>
              <Radio
                aria-describedby={ `${id}-${option.value}` }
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
    </FormField>
  );
};

export {
  RadioTileGroup,
};
