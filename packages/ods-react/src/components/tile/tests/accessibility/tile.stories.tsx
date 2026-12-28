import { Checkbox, CheckboxControl, CheckboxLabel } from '../../../checkbox/src';
import { FormField, FormFieldLabel } from '../../../form-field/src';
import { Radio, RadioControl, RadioGroup, RadioLabel } from '../../../radio-group/src';
import { Tile, TileAltContainer } from '../../src';

export default {
  component: Tile,
  title: 'Tests accessibility',
};

export const Disabled = () => (
  <Tile disabled>
    <Checkbox disabled>
      <div style={{ alignItems: 'center', display: 'flex', gap: '8px', padding: '16px' }}>
        <CheckboxControl />
        <CheckboxLabel>Checkbox tile</CheckboxLabel>
      </div>
    </Checkbox>
  </Tile>
);

export const FocusableRoot = () => (
  <Tile
    selected
    tabIndex={ 0 }>
    Focusable tile
  </Tile>
);

export const WithCheckbox = () => (
  <Tile selected>
    <Checkbox defaultChecked>
      <div>
        <div style={{ alignItems: 'center', display: 'flex', gap: '8px', padding: '16px' }}>
          <CheckboxControl />
          <CheckboxLabel>Checkbox tile</CheckboxLabel>
        </div>

        <TileAltContainer style={{ padding: '16px' }}>
          Additional information
        </TileAltContainer>
      </div>
    </Checkbox>
  </Tile>
);

export const WithRadioGroup = () => (
  <FormField>
    <FormFieldLabel>Plan</FormFieldLabel>

    <RadioGroup defaultValue="starter">
      <div>
        <Tile selected>
          <Radio value="starter">
            <div style={{ alignItems: 'center', display: 'flex', gap: '8px', padding: '16px' }}>
              <RadioControl />
              <RadioLabel>Starter</RadioLabel>
            </div>
          </Radio>
        </Tile>
      </div>

      <div>
        <Tile>
          <Radio value="business">
            <div style={{ alignItems: 'center', display: 'flex', gap: '8px', padding: '16px' }}>
              <RadioControl />
              <RadioLabel>Business</RadioLabel>
            </div>
          </Radio>
        </Tile>
      </div>
    </RadioGroup>
  </FormField>
);
