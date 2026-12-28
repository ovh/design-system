import { type Meta, type StoryObj } from '@storybook/react';
import React from 'react';
import { FileThumbnail, type FileThumbnailProp } from '../../../../ods-react/src/components/file-thumbnail/src';
import { excludeFromDemoControls } from '../../support/controls';
import { staticSourceRenderConfig } from '../../support/source';

type Story = StoryObj<FileThumbnailProp>;

const meta: Meta<FileThumbnailProp> = {
  argTypes: excludeFromDemoControls(['file', 'i18n', 'locale', 'onFileRemove']),
  component: FileThumbnail,
  title: 'React Components/File Thumbnail',
};

export default meta;

export const AnatomyTech: Story = {
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail file={ fakeFile } />
    );
  },
};

export const Default: Story = {
  globals: {
    imports: `import { FileThumbnail } from '@ovhcloud/ods-react';`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail file={ fakeFile } />
    );
  },
};

export const Progress: Story = {
  globals: {
    imports: `import { FileThumbnail } from '@ovhcloud/ods-react';`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail
        file={ fakeFile }
        progress={ 45 }/>
    );
  },
};

export const Disabled: Story = {
  globals: {
    imports: `import { FileThumbnail } from '@ovhcloud/ods-react';`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail
        disabled
        file={ fakeFile } />
    );
  },
};

export const NonDismissible: Story = {
  globals: {
    imports: `import { FileThumbnail } from '@ovhcloud/ods-react';`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'non-dismissible-file.txt', { type: 'text/plain' });

    return (
      <FileThumbnail
        dismissible={ false }
        file={ fakeFile } />
    );
  },
};

export const Overview: Story = {
  parameters: {
    layout: 'centered',
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail file={ fakeFile } />
    );
  },
};

export const Error: Story = {
  globals: {
    imports: `import { FileThumbnail } from '@ovhcloud/ods-react';`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail
        error="Something went wrong"
        file={ fakeFile } />
    );
  },
};

export const ReadOnly: Story = {
  globals: {
    imports: `import { FileThumbnail } from '@ovhcloud/ods-react';`,
  },
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail
        file={ fakeFile }
        readOnly />
    );
  },
};

export const ThemeGenerator: Story = {
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
    layout: 'fullscreen',
  },
  tags: ['!dev'],
  render: ({}) => {
    const fakeFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

    return (
      <FileThumbnail file={ fakeFile } />
    );
  },
};
