import { Tile, TileAltContainer } from '../../src';

export default {
  component: Tile,
  title: 'Tests rendering',
};

export const customStyle = () => (
  <Tile
    data-testid="custom-style"
    style={{ height: '42px' }} />
);

export const render = () => (
  <Tile data-testid="render" />
);

export const selected = () => (
  <>
    <Tile data-testid="unselected">Unselected</Tile>

    <Tile
      data-testid="selected"
      selected>
      <TileAltContainer data-testid="selected-alt-container">Selected</TileAltContainer>
    </Tile>
  </>
);
