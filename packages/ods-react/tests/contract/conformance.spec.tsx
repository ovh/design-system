/**
 * @jest-environment jsdom
 */
import { readFileSync } from 'fs';
import { render } from '@testing-library/react';
import { globSync } from 'glob';
import { type ComponentType, type RefObject, createRef } from 'react';
import * as ods from '../../src/components';

/* What every component of the package promises an integrator: a data-ods attribute named after
   it, to select it in tests and styles, and for one that renders an element on its own, its
   className merged, its style and its ref on its root element. */

type AnyComponent = ComponentType<Record<string, unknown> & { ref?: RefObject<HTMLElement | null> }>;

const components = Object.entries(ods)
  .filter(([name, value]) => /^[A-Z][a-z]/.test(name) && (typeof value === 'function' || (!!value && typeof value === 'object' && '$$typeof' in value)))
  .map(([name, value]) => [name, value as unknown as AnyComponent] as const);

const kebab = (name: string): string => name.replace(/(?<!^)(?=[A-Z])/g, '-').toLowerCase();

// Nodes render as an item or a branch, each with its own data-ods, in their own files.
const DATA_ODS: Record<string, { files: string, values: string[] }> = {
  TreeViewNode: { files: 'src/components/tree-view/src/components/tree-view-node-*/*.tsx', values: ['tree-view-node-item', 'tree-view-node-branch'] },
};

// The props a component cannot render without.
const REQUIRED_PROPS: Record<string, Record<string, unknown>> = {
  Combobox: { items: [] },
  FileThumbnail: { file: new File([''], 'file.txt') },
};

// Rendered alone, these render nothing: FormFieldError outside an invalid field, the others without content.
const NOTHING_ALONE = ['DataTableBody', 'FormFieldError', 'PromptInputFiles'];

/* These render no element of their own: they hold the state of their parts and pass their props
   to a primitive (Modal, Popover...) or to react-markdown, so they have no data-ods to check. */
const NO_ELEMENT = ['Command', 'Drawer', 'Markdown', 'Menu', 'MenuSubmenu', 'Modal', 'Popover', 'Tooltip'];

/* A part of a compound component reads the context of its parent and throws without it: only its
   data-ods is checked, in its source. Any other error fails the test. */
const NEEDS_PARENT = /must be used within a Provider|forgot to wrap component within/;

// Menu parts read the context of their parent without checking it, so they fail with a TypeError.
const NEEDS_PARENT_UNCHECKED = ['MenuGroup', 'MenuItem'];

// className goes on the container, the other props on the field they wrap.
const FIELD_WRAPPERS = ['Input', 'Password'];

describe('Component conformance', () => {
  it('should find the components of the package', () => {
    expect(components.length).toBeGreaterThan(100);
  });

  describe.each(components.filter(([name]) => !NO_ELEMENT.includes(name)))('%s', (name, Component) => {
    it('should set its own data-ods attribute in its source', () => {
      const { files, values } = DATA_ODS[name] ?? { files: `src/components/*/src/components/${kebab(name)}/${name}.tsx`, values: [kebab(name)] };
      const source = globSync(files).map((file) => readFileSync(file, 'utf8')).join('\n');

      values.forEach((value) => {
        expect(source).toMatch(new RegExp(`data-ods['"]?\\s*[:=]\\s*\\{?\\s*['"]${value}['"]`));
      });
    });

    it('should render alone with its className, style and ref, or need its parent', () => {
      const ref = createRef<HTMLElement>();
      let rendered;
      try {
        rendered = render(<Component { ...REQUIRED_PROPS[name] } className="conformance" data-testid="conformance" ref={ ref } style={{ marginTop: '7px' }} />);
      } catch (error) {
        if (NEEDS_PARENT_UNCHECKED.includes(name) || NEEDS_PARENT.test((error as Error).message)) {
          return;
        }
        throw error;
      }
      if (NOTHING_ALONE.includes(name)) {
        return;
      }
      const element = rendered.getByTestId('conformance');

      expect(element.getAttribute('data-ods')).toBe(kebab(name));
      expect(element.style.marginTop).toBe('7px');
      expect(ref.current).toBe(element);
      if (FIELD_WRAPPERS.includes(name)) {
        expect(element.closest('.conformance')).not.toBeNull();
      } else {
        expect(element.classList.contains('conformance')).toBe(true);
      }
    });
  });
});
