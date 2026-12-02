import { FormField, FormFieldHelper, FormFieldLabel, ICON_NAME, Icon, Meter, Password, TEXT_PRESET, Text, VisuallyHidden } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ChangeEvent, type JSX, useId, useState } from 'react';
import style from './index.module.scss';

// Replace these rules with your own password policy: the level is the number of rules met.
const RULES = [
  { label: 'At least 12 characters', test: (password: string): boolean => password.length >= 12 },
  { label: 'Upper and lower case letters', test: (password: string): boolean => /\p{Ll}/u.test(password) && /\p{Lu}/u.test(password) },
  { label: 'At least one digit', test: (password: string): boolean => /\p{Nd}/u.test(password) },
  { label: 'At least one symbol, such as ! or #', test: (password: string): boolean => /[^\p{L}\p{N}\s]/u.test(password) },
];
const LEVELS = ['Very weak', 'Weak', 'Fair', 'Strong', 'Very strong'];

// The meter step of the "Fair" level: below it the meter is critical, on it a warning, above it normal.
const FAIR_STEP = 3;

const PasswordField = (): JSX.Element => {
  const [password, setPassword] = useState('');
  const id = useId();
  const levelId = `${id}-level`;
  const rulesId = `${id}-rules`;
  const metRules = RULES.map(({ test }) => test(password));
  const score = metRules.filter(Boolean).length;
  const strength = password ? LEVELS[score] : 'Type a password to see its strength';

  function onPasswordChange(event: ChangeEvent<HTMLInputElement>): void {
    setPassword(event.target.value);
  }

  return (
    <FormField className={ style['password-field'] }>
      <FormFieldLabel>
        Password
      </FormFieldLabel>

      <Password
        aria-describedby={ `${levelId} ${rulesId}` }
        autoComplete="new-password"
        className={ style['password-field__input'] }
        onChange={ onPasswordChange }
        spellCheck={ false }
        value={ password } />

      <div className={ style['password-field__strength'] }>
        <Meter
          aria-label="Password strength"
          aria-valuetext={ strength }
          high={ FAIR_STEP }
          low={ FAIR_STEP }
          max={ LEVELS.length }
          optimum={ LEVELS.length }
          value={ password ? score + 1 : 0 } />

        <FormFieldHelper
          aria-live="polite"
          id={ levelId }>
          <Text
            className={ style['password-field__strength__level'] }
            preset={ TEXT_PRESET.small }>
            { password ? `Strength: ${strength}` : strength }
          </Text>
        </FormFieldHelper>
      </div>

      <ul
        className={ style['password-field__rules'] }
        id={ rulesId }>
        {
          RULES.map(({ label }, index) => (
            <Text
              as="li"
              className={ classNames(
                style['password-field__rules__rule'],
                { [style['password-field__rules__rule--met']]: metRules[index] },
              )}
              key={ label }
              preset={ TEXT_PRESET.small }>
              <Icon
                className={ style['password-field__rules__rule__icon'] }
                name={ metRules[index] ? ICON_NAME.check : ICON_NAME.xmark } />

              { label }

              <VisuallyHidden>
                { metRules[index] ? ', done' : ', not yet' }
              </VisuallyHidden>
            </Text>
          ))
        }
      </ul>
    </FormField>
  );
};

export {
  PasswordField,
};
