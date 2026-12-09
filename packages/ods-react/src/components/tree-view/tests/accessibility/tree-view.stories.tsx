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

export const ariaInvalid = () => (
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

export const ariaLabel = () => (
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

export const inFormField = () => (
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
