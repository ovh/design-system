import { TEXT_PRESET, Text } from '../../src';

export default {
  component: Text,
  title: 'Tests rendering',
};

export const CustomTag = () => (
  <Text
    preset={ TEXT_PRESET.heading3 }
    as="span">
    Should render a span
  </Text>
);
