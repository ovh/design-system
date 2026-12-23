var e=`import { type Meta, type StoryObj } from '@storybook/react';
import React, { useRef, useState } from 'react';
import { BUTTON_EMPHASIS, Button, BUTTON_SIZE, BUTTON_STATUS } from '../../../../ods-react/src/components/button/src';
import { FormField, FormFieldLabel } from '../../../../ods-react/src/components/form-field/src';
import { Icon, ICON_NAME } from '../../../../ods-react/src/components/icon/src';
import {
  TreeView,
  TreeViewNode,
  TreeViewNodes,
  type TreeViewProp,
  type TreeViewValueChangeDetail,
} from '../../../../ods-react/src/components/tree-view/src';
import { excludeFromDemoControls } from '../../support/controls';
import { staticSourceRenderConfig } from '../../support/source';

type Story = StoryObj<TreeViewProp>;

const meta: Meta<TreeViewProp> = {
  argTypes: excludeFromDemoControls(['defaultExpandedValue', 'defaultValue', 'items', 'onExpandedChange', 'onValueChange', 'expandedValue', 'value']),
  component: TreeView,
  subcomponents: { TreeViewNode, TreeViewNodes },
  title: 'React Components/Tree View',
};

export default meta;

export const AnatomyTech: Story = {
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];

    return (
      <TreeView items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
};

export const Default: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];

    return (
      <TreeView
        aria-label="Project files"
        items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
};

export const Overview: Story = {
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];

    return (
      <TreeView
        aria-label="Project files"
        items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
};

export const Multiple: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    return (
      <TreeView
        aria-label="Project files"
        items={ items }
        multiple>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    )
  }
}

export const Disabled: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    return (
      <TreeView
        aria-label="Project files"
        disabled
        items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
}

export const CustomRender: Story = {
  globals: {
    imports: \`import { Icon, ICON_NAME, TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    return (
      <TreeView
        aria-label="Project files"
        items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item }>
              { ({ item, isBranch, isExpanded }) => (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  { isBranch ? (isExpanded ? <Icon name={ ICON_NAME.folderMinus } /> : <Icon name={ ICON_NAME.folderPlus } />) : <Icon name={ ICON_NAME.file } /> }
                  <span>{ item.name }</span>
                </span>
              ) }
            </TreeViewNode>
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
}

export const DefaultExpandedValue: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    return (
      <TreeView
        aria-label="Project files"
        defaultExpandedValue={["src", "components"]}
        items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
}

export const Controlled: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes, type TreeViewValueChangeDetail } from '@ovhcloud/ods-react';
import { useState } from 'react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    const [selectedId, setSelectedId] = useState<string | undefined>('package.json');
    return (
      <>
        <TreeView
          aria-label="Project files"
          items={ items }
          onValueChange={(d: TreeViewValueChangeDetail) => setSelectedId(d.value[0])}
          value={ selectedId ? [selectedId] : undefined }>
          <TreeViewNodes>
            { items.map((item) => (
              <TreeViewNode key={ item.id } item={ item } />
            )) }
          </TreeViewNodes>
        </TreeView>
        <div style={{ marginTop: 8 }}>Selected: { selectedId ?? 'None' }</div>
      </>
    );
  }
}

export const ControlledMultiple: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes, type TreeViewValueChangeDetail } from '@ovhcloud/ods-react';
import { useState } from 'react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    const [selectedIds, setSelectedIds] = useState<string[]>(['package.json', 'index.ts']);
    return (
      <>
        <TreeView
          aria-label="Project files"
          items={ items }
          multiple
          onValueChange={(d: TreeViewValueChangeDetail) => setSelectedIds(Array.isArray(d.value) ? d.value : [d.value].filter(Boolean) as string[])}
          value={ selectedIds }>
          <TreeViewNodes>
            { items.map((item) => (
              <TreeViewNode key={ item.id } item={ item } />
            )) }
          </TreeViewNodes>
        </TreeView>
        <div style={{ marginTop: 8 }}>Selected: { selectedIds.length ? selectedIds.join(', ') : 'None' }</div>
      </>
    );
  }
}

export const DisabledItems: Story = {
  globals: {
    imports: \`import { TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts', disabled: true },
          {
            id: 'components',
            name: 'components',
            disabled: true,
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx', disabled: true },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json', disabled: true },
      { id: 'readme.md', name: 'README.md' },
    ];
    return (
      <TreeView
        aria-label="Project files"
        items={ items }>
        <TreeViewNodes>
          { items.map((item) => (
            <TreeViewNode key={ item.id } item={ item } />
          )) }
        </TreeViewNodes>
      </TreeView>
    );
  }
}

export const InFormField: Story = {
  globals: {
    imports: \`import { FormField, FormFieldLabel, TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          {
            id: 'components',
            name: 'components',
            children: [
              { id: 'Button.tsx', name: 'Button.tsx' },
              { id: 'Card.tsx', name: 'Card.tsx' },
            ],
          },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ];
    return (
      <FormField>
        <FormFieldLabel>Choose a file</FormFieldLabel>
        <TreeView items={ items }>
          <TreeViewNodes>
            { items.map((item) => (
              <TreeViewNode key={ item.id } item={ item } />
            )) }
          </TreeViewNodes>
        </TreeView>
      </FormField>
    );
  }
}

export const DynamicChildren: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, BUTTON_SIZE, BUTTON_STATUS, Icon, ICON_NAME, TreeView, TreeViewNode, TreeViewNodes } from '@ovhcloud/ods-react';
import { useRef, useState } from 'react';\`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    type Item = { id: string, name: string, children?: Item[] };
    const [items, setItems] = useState<Item[]>([
      {
        id: 'src',
        name: 'src',
        children: [
          { id: 'app.tsx', name: 'app.tsx' },
          { id: 'index.ts', name: 'index.ts' },
          { id: 'components', name: 'components', children: [] },
        ],
      },
      { id: 'package.json', name: 'package.json' },
      { id: 'readme.md', name: 'README.md' },
    ]);
    const counter = useRef(1);

    function addChildTo(collection: Item[], parentId: string, newNode: Item): Item[] {
      return collection.map((node) => {
        if (node.id === parentId) {
          const nextChildren = Array.isArray(node.children) ? [...node.children, newNode] : [newNode];
          return { ...node, children: nextChildren };
        }
        if (node.children?.length) {
          return { ...node, children: addChildTo(node.children, parentId, newNode) };
        }
        return node;
      });
    }

    function removeNodeFrom(collection: Item[], nodeId: string): Item[] {
      return collection
        .filter((node) => node.id !== nodeId)
        .map((node) => node.children?.length ? { ...node, children: removeNodeFrom(node.children, nodeId) } : node);
    }

    function handleAddChild(parentId: string): void {
      const id = \`new-file-\${counter.current++}.txt\`;
      const newNode = { id, name: id };
      setItems((prev) => addChildTo(prev, parentId, newNode));
    }

    function handleDelete(nodeId: string): void {
      setItems((prev) => removeNodeFrom(prev, nodeId));
    }

    function handleAddRootFile(): void {
      const id = \`new-file-\${counter.current++}.txt\`;
      const newNode = { id, name: id };
      setItems((prev) => [...prev, newNode]);
    }

    return (
      <div>
        <div style={{ marginBottom: 16 }}>
          <Button
            aria-label="Add file at root level"
            emphasis={ BUTTON_EMPHASIS.medium }
            onClick={ handleAddRootFile }
            size={ BUTTON_SIZE.xs }>
            <Icon name={ ICON_NAME.plus } />
            Add file at root level
          </Button>
        </div>
        <TreeView
          aria-label="Project files"
          items={ items }
          multiple>
          <TreeViewNodes>
            { items.map((item) => (
              <TreeViewNode key={ item.id } item={ item }>
                { ({ item, isBranch }) => (
                  <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      { isBranch ? <Icon name={ ICON_NAME.folder } /> : <Icon name={ ICON_NAME.file } /> }
                      <span>{ item.name }</span>
                    </span>
                    <div style={{ display: 'inline-flex', marginLeft: 'auto', alignItems: 'center', gap: 8}}>
                      { isBranch ? (
                        <Button
                        aria-label="Add child"
                        emphasis={ BUTTON_EMPHASIS.medium }
                        onClick={(e) => { e.stopPropagation(); handleAddChild(item.id); }}
                        size={ BUTTON_SIZE.xs }
                        onKeyDown={(e) => { e.stopPropagation(); }}
                        >
                          <Icon name={ ICON_NAME.plus } />
                        </Button>
                      ) : null }
                      <Button
                        aria-label="Delete"
                        emphasis={ BUTTON_EMPHASIS.medium }
                        status={ BUTTON_STATUS.critical }
                        onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }}
                        onMouseDown={(e) => { e.stopPropagation(); }}
                        onKeyDown={(e) => { e.stopPropagation(); }}
                        size={ BUTTON_SIZE.xs }>
                        <Icon name={ ICON_NAME.trash } />
                      </Button>
                    </div>
                  </div>
                ) }
              </TreeViewNode>
            )) }
          </TreeViewNodes>
        </TreeView>
      </div>
    );
  }
}

export const ThemeGenerator: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['!dev'],
  render: ({}) => {
    const items = [
      { id: 'src', name: 'src', children: [ { id: 'components', name: 'components', children: [{ id: 'Button.tsx', name: 'Button.tsx' }, { id: 'button.scss', name: 'button.scss' }] } ] },
      { id: 'package.json', name: 'package.json' },
    ];
    return (
      <div style={{ display: 'flex', gap: '24px' }}>
        <TreeView items={ items }>
          <TreeViewNodes>
            { items.map((item) => (
              <TreeViewNode key={ item.id } item={ item } />
            )) }
          </TreeViewNodes>
        </TreeView>

        <TreeView disabled items={ items }>
          <TreeViewNodes>
            { items.map((item) => (
              <TreeViewNode key={ item.id } item={ item } />
            )) }
          </TreeViewNodes>
        </TreeView>
      </div>
    );
  }
};
`;export{e as default};