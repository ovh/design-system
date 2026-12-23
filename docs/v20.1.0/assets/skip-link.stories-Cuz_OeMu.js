var e=`import { type Decorator, type Meta, type StoryObj } from '@storybook/react';
import React from 'react';
import { Button } from '../../../../ods-react/src/components/button/src';
import { SkipLink, SkipLinkItem, type SkipLinkProp } from '../../../../ods-react/src/components/skip-link/src';

type Story = StoryObj<SkipLinkProp>;

const meta: Meta<SkipLinkProp> = {
  component: SkipLink,
  subcomponents: { SkipLinkItem },
  tags: ['new'],
  title: 'React Components/Skip Link',
};

export default meta;

// The fixed Skip Link takes its place in this frame instead of the docs page, which clips it
// while it is hidden.
const pageFrame: Decorator = (story) => (
  <div style={{ contain: 'paint', border: '1px dashed var(--ods-semantic-color-border-container)', padding: '64px 16px 16px' }}>
    { story() }
  </div>
);

// Shown as when one of its links has the focus.
const shownStyle = { position: 'static', transform: 'none', boxShadow: 'var(--ods-semantic-shadow-overlay)' } as const;

export const AnatomyTech: Story = {
  tags: ['!dev'],
  render: ({}) => (
    <SkipLink style={ shownStyle }>
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
      <SkipLinkItem href="#search">Skip to search</SkipLinkItem>
    </SkipLink>
  ),
};

export const Default: Story = {
  decorators: [pageFrame],
  globals: {
    imports: \`import { Button, SkipLink, SkipLinkItem } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <>
      <SkipLink>
        <SkipLinkItem href="#default-content">Skip to content</SkipLinkItem>
      </SkipLink>

      <header>
        Header <Button>Header button</Button>
      </header>

      <div id="default-content">
        Main content <Button>Content button</Button>
      </div>
    </>
  ),
};

export const Overview: Story = {
  tags: ['!dev'],
  parameters: {
    layout: 'centered',
  },
  render: ({}) => (
    <SkipLink style={ shownStyle }>
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
      <SkipLinkItem href="#menu">Skip to main menu</SkipLinkItem>
      <SkipLinkItem href="#search">Skip to search</SkipLinkItem>
    </SkipLink>
  ),
};

export const Regions: Story = {
  decorators: [pageFrame],
  globals: {
    imports: \`import { Button, SkipLink, SkipLinkItem } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <>
      <SkipLink>
        <SkipLinkItem href="#regions-content">Skip to content</SkipLinkItem>
        <SkipLinkItem href="#regions-search">Skip to search</SkipLinkItem>
      </SkipLink>

      <header>
        <input
          aria-label="Search"
          id="regions-search"
          type="search" />
      </header>

      <div id="regions-content">
        Main content <Button>Content button</Button>
      </div>
    </>
  ),
};

export const ThemeGenerator: Story = {
  tags: ['!dev'],
  render: ({}) => (
    <SkipLink style={ shownStyle }>
      <SkipLinkItem href="#main">Skip to content</SkipLinkItem>
      <SkipLinkItem href="#search">Skip to search</SkipLinkItem>
    </SkipLink>
  ),
};
`;export{e as default};