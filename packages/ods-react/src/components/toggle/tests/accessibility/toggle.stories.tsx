import { Toggle, ToggleControl, ToggleLabel } from '../../src';

export default {
  component: Toggle,
  title: 'Tests accessibility',
};

export const AriaLabel = () => (
  <Toggle aria-label="Enable dark mode">
    <ToggleControl />
    <ToggleLabel>Dark mode</ToggleLabel>
  </Toggle>
);

export const Disabled = () => (
  <Toggle disabled>
    <ToggleControl />
    <ToggleLabel>Enable dark mode</ToggleLabel>
  </Toggle>
);

export const Invalid = () => (
  <Toggle invalid>
    <ToggleControl />
    <ToggleLabel>Enable dark mode</ToggleLabel>
  </Toggle>
);

export const Label = () => (
  <Toggle>
    <ToggleControl />
    <ToggleLabel>Enable dark mode</ToggleLabel>
  </Toggle>
);

export const WithLabels = () => (
  <>
    <Toggle withLabels>
      <ToggleControl />
      <ToggleLabel>Enable dark mode</ToggleLabel>
    </Toggle>

    <Toggle defaultChecked withLabels>
      <ToggleControl />
      <ToggleLabel>Enable notifications</ToggleLabel>
    </Toggle>
  </>
);
