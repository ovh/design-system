import { FormField, FormFieldError, FormFieldHelper, FormFieldLabel } from '../../../form-field/src';
import { TreeView, TreeViewNode, TreeViewNodes } from '../../src';

export default {
  component: TreeView,
  title: 'Tests accessibility',
};

const items = [
  {
    children: [
      { id: 'app.tsx', name: 'app.tsx' },
      { id: 'index.ts', name: 'index.ts' },
    ],
    id: 'src',
    name: 'src',
  },
  { id: 'package.json', name: 'package.json' },
];

const itemsWithDisabled = [
  {
    children: [
      { id: 'app.tsx', name: 'app.tsx' },
      { disabled: true, id: 'index.ts', name: 'index.ts' },
    ],
    id: 'src',
    name: 'src',
  },
  { disabled: true, id: 'package.json', name: 'package.json' },
];

export const AriaInvalid = () => (
  <TreeView
    aria-invalid
    aria-label="Project files"
    items={ items }>
    <TreeViewNodes>
      { items.map((item) => (
        <TreeViewNode
          item={ item }
          key={ item.id } />
      )) }
    </TreeViewNodes>
  </TreeView>
);

export const AriaLabel = () => (
  <TreeView
    aria-label="Project files"
    items={ items }>
    <TreeViewNodes>
      { items.map((item) => (
        <TreeViewNode
          item={ item }
          key={ item.id } />
      )) }
    </TreeViewNodes>
  </TreeView>
);

export const Disabled = () => (
  <FormField>
    <FormFieldLabel>Project files</FormFieldLabel>

    <TreeView
      defaultExpandedValue={ ['src'] }
      disabled
      items={ items }>
      <TreeViewNodes>
        { items.map((item) => (
          <TreeViewNode
            item={ item }
            key={ item.id } />
        )) }
      </TreeViewNodes>
    </TreeView>
  </FormField>
);

export const DisabledItems = () => (
  <FormField>
    <FormFieldLabel>Project files</FormFieldLabel>

    <TreeView
      defaultExpandedValue={ ['src'] }
      items={ itemsWithDisabled }>
      <TreeViewNodes>
        { itemsWithDisabled.map((item) => (
          <TreeViewNode
            item={ item }
            key={ item.id } />
        )) }
      </TreeViewNodes>
    </TreeView>
  </FormField>
);

export const InFormField = () => (
  <FormField invalid>
    <FormFieldLabel>Project files</FormFieldLabel>

    <TreeView items={ items }>
      <TreeViewNodes>
        { items.map((item) => (
          <TreeViewNode
            item={ item }
            key={ item.id } />
        )) }
      </TreeViewNodes>
    </TreeView>

    <FormFieldHelper>Pick the file to open.</FormFieldHelper>

    <FormFieldError>Select a file.</FormFieldError>
  </FormField>
);

export const Multiple = () => (
  <FormField>
    <FormFieldLabel>Project files</FormFieldLabel>

    <TreeView
      defaultExpandedValue={ ['src'] }
      defaultValue={ ['app.tsx', 'index.ts'] }
      items={ items }
      multiple>
      <TreeViewNodes>
        { items.map((item) => (
          <TreeViewNode
            item={ item }
            key={ item.id } />
        )) }
      </TreeViewNodes>
    </TreeView>
  </FormField>
);
