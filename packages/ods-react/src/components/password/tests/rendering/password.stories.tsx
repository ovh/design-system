import { Password } from '../../src';

export default {
  component: Password,
  title: 'Tests rendering',
};

export const ClearableDefaultValue = () => (
  <Password
    clearable
    defaultValue="Some value"
    locale="en" />
);

export const ClearableEmpty = () => (
  <Password
    clearable
    locale="en" />
);

export const ClearableValue = () => (
  <Password
    clearable
    locale="en"
    value="Some value" />
);
