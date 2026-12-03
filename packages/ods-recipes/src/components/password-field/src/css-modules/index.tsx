import { FormField, FormFieldHelper, FormFieldLabel, ICON_NAME, Icon, Meter, Password, TEXT_PRESET, Text, VisuallyHidden } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ChangeEvent, type JSX, useId, useState } from 'react';
import style from './index.module.scss';

const MESSAGES = {
  empty: 'Type a password to see its strength',
  label: 'Password',
  meter: 'Password strength',
  rule: (rule: string, met: boolean): string => `${rule}, ${met ? 'done' : 'not yet'}`,
  strength: (level: string): string => `Strength: ${level}`,
};

// In Unicode code points, as NIST SP 800-63B asks.
const countCharacters = (password: string): number => [...password].length;

// Replace these rules with your own password policy.
const RULES = [
  { label: 'At least 12 characters', test: (password: string): boolean => countCharacters(password) >= 12 },
  { label: 'Upper and lower case letters', test: (password: string): boolean => /\p{Ll}/u.test(password) && /\p{Lu}/u.test(password) },
  { label: 'At least one digit', test: (password: string): boolean => /\p{Nd}/u.test(password) },
  { label: 'At least one symbol, such as ! or #', test: (password: string): boolean => /[\p{P}\p{S}]/u.test(password) },
];

// The strength grows with the length, which weighs the most in a password. LEVELS starts at 0 and is sorted by length.
const LEVELS = [
  { label: 'Very weak', minLength: 0 },
  { label: 'Weak', minLength: 8 },
  { accepted: true, label: 'Fair', minLength: 12 },
  { label: 'Strong', minLength: 16 },
  { label: 'Very strong', minLength: 20 },
];

// The level of a password that just meets every rule: below it the meter is critical, on it a warning, above it normal.
const ACCEPTED_LEVEL = LEVELS.findIndex(({ accepted }) => accepted);

const PasswordField = (): JSX.Element => {
  const [password, setPassword] = useState('');
  const id = useId();
  const levelId = `${id}-level`;
  const rulesId = `${id}-rules`;
  // Replaces the description FormField gives the field: add the id of a FormFieldError here too.
  const describedBy = `${levelId} ${rulesId}`;
  const rules = RULES.map(({ label, test }) => ({ label, met: test(password) }));
  const lengthLevel = LEVELS.filter(({ minLength }) => countCharacters(password) >= minLength).length - 1;
  // Until the password meets every rule, its strength stays below the accepted level, so the meter never contradicts the list.
  const level = rules.every(({ met }) => met) ? Math.max(lengthLevel, ACCEPTED_LEVEL) : Math.min(lengthLevel, ACCEPTED_LEVEL - 1);
  const strength = password ? LEVELS[level]?.label ?? '' : MESSAGES.empty;

  function onPasswordChange(event: ChangeEvent<HTMLInputElement>): void {
    setPassword(event.target.value);
  }

  return (
    <FormField className={ style['password-field'] }>
      <FormFieldLabel>
        { MESSAGES.label }
      </FormFieldLabel>

      <Password
        aria-describedby={ describedBy }
        autoComplete="new-password"
        className={ style['password-field__input'] }
        name="password"
        onChange={ onPasswordChange }
        spellCheck={ false }
        value={ password } />

      <div className={ style['password-field__strength'] }>
        <Meter
          aria-label={ MESSAGES.meter }
          aria-valuetext={ strength }
          high={ ACCEPTED_LEVEL + 1 }
          low={ ACCEPTED_LEVEL + 1 }
          max={ LEVELS.length }
          optimum={ LEVELS.length }
          value={ password ? level + 1 : 0 } />

        <FormFieldHelper
          aria-live="polite"
          id={ levelId }>
          <Text
            className={ style['password-field__strength__level'] }
            preset={ TEXT_PRESET.small }>
            { password ? MESSAGES.strength(strength) : strength }
          </Text>
        </FormFieldHelper>
      </div>

      <ul
        className={ style['password-field__rules'] }
        id={ rulesId }>
        {
          rules.map(({ label, met }) => (
            <Text
              as="li"
              className={ classNames(
                style['password-field__rules__rule'],
                { [style['password-field__rules__rule--met']]: met },
              )}
              key={ label }
              preset={ TEXT_PRESET.small }>
              <Icon
                className={ style['password-field__rules__rule__icon'] }
                name={ met ? ICON_NAME.check : ICON_NAME.minus } />

              <span aria-hidden="true">
                { label }
              </span>

              <VisuallyHidden>
                { MESSAGES.rule(label, met) }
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
