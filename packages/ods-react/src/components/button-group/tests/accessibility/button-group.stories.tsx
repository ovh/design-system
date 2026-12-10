import { ButtonGroup, ButtonGroupItem } from '../../src';

export default {
  component: ButtonGroup,
  title: 'Tests accessibility',
};

export const Multiple = () => (
  <ButtonGroup aria-label="Text style" defaultValue={ ['bold'] } multiple>
    <ButtonGroupItem value="bold">Bold</ButtonGroupItem>
    <ButtonGroupItem value="italic">Italic</ButtonGroupItem>
    <ButtonGroupItem value="underline">Underline</ButtonGroupItem>
  </ButtonGroup>
);

export const Single = () => (
  <ButtonGroup aria-label="Text alignment" defaultValue={ ['left'] }>
    <ButtonGroupItem value="left">Left</ButtonGroupItem>
    <ButtonGroupItem value="center">Center</ButtonGroupItem>
    <ButtonGroupItem value="right">Right</ButtonGroupItem>
  </ButtonGroup>
);
