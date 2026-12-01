import { Select, SelectContent, SelectControl } from '../../src';

export default {
  component: Select,
  title: 'Tests rendering',
};

export const DefaultWidth = () => (
  <>
    <style>{ '.probe-wide { width: 400px; }' }</style>
    <div data-testid="default"><Select className="probe" items={ [] }><SelectControl /><SelectContent /></Select></div>
    <div data-testid="narrow" style={ { width: '200px' } }><Select className="probe" items={ [] }><SelectControl /><SelectContent /></Select></div>
    <div data-testid="override"><Select className="probe probe-wide" items={ [] }><SelectControl /><SelectContent /></Select></div>
  </>
);

export const inScrollContainer = () => (
  <div style={{ height: '100px', overflow: 'auto' }}>
    { /* Taller than the viewport: a shorter spacer keeps the hidden select in view and the test passes without the fix. */ }
    <div style={{ height: '2000px' }} />
    <Select items={ [{ label: 'A', value: 'a' }] }>
      <SelectControl />
      <SelectContent />
    </Select>
  </div>
);

export const listWidth = () => (
  <Select
    data-testid="list-width"
    defaultOpen
    items={ [{ label: 'A', value: 'a' }] }>
    <SelectControl />
    <SelectContent createPortal={ false } />
  </Select>
);
