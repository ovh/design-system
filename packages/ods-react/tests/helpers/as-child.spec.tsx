/**
 * @jest-environment jsdom
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { type JSX, createRef } from 'react';
import { AsChildSlot } from '../../src/helpers/AsChild';

describe('AsChildSlot', () => {
  it('should call the handler of the component and the one of its child', () => {
    const onComponentClick = jest.fn();
    const onChildClick = jest.fn();
    render(
      <AsChildSlot onClick={ onComponentClick }>
        <button onClick={ onChildClick }>Child</button>
      </AsChildSlot>,
    );

    fireEvent.click(screen.getByText('Child'));

    expect(onChildClick).toHaveBeenCalledTimes(1);
    expect(onComponentClick).toHaveBeenCalledTimes(1);
  });

  it('should not call the handler of the component when the child prevents the default', () => {
    const onComponentClick = jest.fn();
    render(
      <AsChildSlot onClick={ onComponentClick }>
        <button onClick={ (event) => event.preventDefault() }>Child</button>
      </AsChildSlot>,
    );

    fireEvent.click(screen.getByText('Child'));

    expect(onComponentClick).not.toHaveBeenCalled();
  });

  it('should call both handlers when the child calls them without an event', () => {
    const onComponentClick = jest.fn();
    const onChildClick = jest.fn();
    function Child({ onClick }: { onClick: () => void }): JSX.Element {
      return <button onClick={ () => onClick() }>Child</button>;
    }
    render(
      <AsChildSlot onClick={ onComponentClick }>
        <Child onClick={ onChildClick } />
      </AsChildSlot>,
    );

    fireEvent.click(screen.getByText('Child'));

    expect(onChildClick).toHaveBeenCalledTimes(1);
    expect(onComponentClick).toHaveBeenCalledTimes(1);
  });

  it('should merge the class names and the styles, the child winning on a shared style', () => {
    render(
      <AsChildSlot className="component" style={{ color: 'red', margin: 1 }}>
        <button className="child" style={{ color: 'blue' }}>Child</button>
      </AsChildSlot>,
    );

    const child = screen.getByText('Child');

    expect(child.className).toBe('component child');
    expect(child.style.color).toBe('blue');
    expect(child.style.margin).toBe('1px');
  });

  it('should keep the attributes of the component that the child does not set', () => {
    render(
      <AsChildSlot aria-label="Edit" data-ods="trigger">
        <button>Child</button>
      </AsChildSlot>,
    );

    const child = screen.getByText('Child');

    expect(child.getAttribute('aria-label')).toBe('Edit');
    expect(child.getAttribute('data-ods')).toBe('trigger');
  });

  it('should forward the ref to the child element', () => {
    const ref = createRef<HTMLElement>();
    render(
      <AsChildSlot ref={ ref }>
        <button>Child</button>
      </AsChildSlot>,
    );

    expect(ref.current).toBe(screen.getByText('Child'));
  });
});
