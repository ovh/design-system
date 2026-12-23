var e=`import { type Meta, type StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { BUTTON_EMPHASIS, BUTTON_STATUS, Button } from '../../../../ods-react/src/components/button/src';
import { ICON_NAME, Icon } from '../../../../ods-react/src/components/icon/src';
import {
  Modal,
  ModalBody,
  ModalContent,
  type ModalOpenChangeDetail,
  type ModalProp,
  ModalTrigger,
  ModalHeader,
} from '../../../../ods-react/src/components/modal/src';
import { Select, SelectContent, SelectControl } from '../../../../ods-react/src/components/select/src';
import { TEXT_PRESET, Text } from '../../../../ods-react/src/components/text/src';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../../ods-react/src/components/tooltip/src';
import { excludeFromDemoControls } from '../../support/controls';
import { staticSourceRenderConfig } from '../../support/source';

type Story = StoryObj<ModalProp>;

const meta: Meta<ModalProp> = {
  argTypes: excludeFromDemoControls(['defaultOpen', 'i18n', 'initialFocusedElement', 'locale', 'onOpenChange', 'open']),
  component: Modal,
  subcomponents: { ModalBody, ModalContent, ModalHeader, ModalTrigger },
  title: 'React Components/Modal',
};

export default meta;

export const AnatomyTech: Story = {
  tags: ['!dev'],
  render: ({}) => (
    <div style={{
      display: 'flex',
      flexFlow: 'column',
      rowGap: 'var(--ods-semantic-size-space-gap-block)',
      alignItems: 'start',
      zIndex: 0,
      position: 'relative'
    }}>
      <div style={{
        position: 'relative',
        minWidth: '320px',
        minHeight: '140px'
      }}>
        <Modal
          backdropStyle={{ position: 'absolute' }}
          // @ts-ignore force ark attribute to avoid inert on page
          modal={ false }
          open
          positionerStyle={{ position: 'absolute' }}>
          <ModalContent
            createPortal={ false }
            style={{
              width: '280px',
              minWidth: 'auto',
              animation: 'none',
            }}>
            <ModalHeader>
              <Text as="span" preset={ TEXT_PRESET.heading4 }>
                Overview
              </Text>
            </ModalHeader>

            <ModalBody>
                Lorem ipsum dolor sit amet ...
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>

      <Modal>
        <ModalTrigger asChild>
          <Button emphasis={ BUTTON_EMPHASIS.medium }>
            Trigger Modal
          </Button>
        </ModalTrigger>
      </Modal>
    </div>
  ),
};

export const Default: Story = {
  globals: {
    imports: \`import { Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Modal>
      <ModalTrigger>
        Trigger Modal
      </ModalTrigger>
      <ModalContent>
        <ModalHeader>My modal header</ModalHeader>
        <ModalBody>
          My modal content
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const Controlled: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Modal, ModalBody, ModalContent, ModalHeader, type ModalOpenChangeDetail } from '@ovhcloud/ods-react';
import { useState } from 'react';\`,
  },
  tags: ['!dev'],
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  render: ({}) => {
    const [isOpen, setIsOpen] = useState(false);

    function onOpenChange({ open }: ModalOpenChangeDetail) {
      setIsOpen(open);
    }

    function openModal() {
      setIsOpen(true);
    }

    return (
      <>
        <Button emphasis={ BUTTON_EMPHASIS.high } onClick={ openModal }>
          Trigger Modal
        </Button>

        <Modal
          onOpenChange={ onOpenChange }
          open={ isOpen }>
          <ModalContent>
            <ModalHeader>Controlled modal</ModalHeader>
            <ModalBody>
              Content
            </ModalBody>
          </ModalContent>
        </Modal>
      </>
    );
  },
};

export const NonDismissible: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent dismissible={ false }>
        <ModalHeader>Non dismissible</ModalHeader>
        <ModalBody>
          My modal content
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const NonEscapable: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  parameters: {
    docs: {
      source: { ...staticSourceRenderConfig() },
    },
  },
  render: ({}) => (
    <Modal
      closeOnEscape={ false }
      closeOnInteractOutside={ false }>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent>
        <ModalHeader>Non escapable</ModalHeader>
        <ModalBody>
          My modal content
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const OverlayElements: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, ICON_NAME, Button, Icon, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger, Select, SelectContent, SelectControl, Tooltip, TooltipContent, TooltipTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent>
        <ModalHeader>Overlay elements</ModalHeader>
        <ModalBody style={{ display: 'grid', columnGap: '8px', alignItems: 'center', gridTemplateColumns: '1fr max-content' }}>
          <Select items={[
            { label: 'Dog', value:'dog' },
            { label: 'Cat', value:'cat' },
            { label: 'Hamster', value:'hamster' },
            { label: 'Parrot', value:'parrot' },
            { label: 'Spider', value:'spider' },
            { label: 'Goldfish', value:'goldfish' },
          ]}>
            <SelectControl />

            <SelectContent createPortal={ false } />
          </Select>

          <Tooltip>
            <TooltipTrigger asChild>
              <Icon
                name={ ICON_NAME.circleQuestion }
                style={{ fontSize: '24px' }} />
            </TooltipTrigger>

            <TooltipContent createPortal={ false }>
              This is the tooltip content
            </TooltipContent>
          </Tooltip>
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const AccessibilityActions: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, BUTTON_STATUS, Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent
        aria-describedby="modal-content"
        aria-labelledby="modal-title"
        role="alertdialog">
        <ModalHeader><span id="modal-title">Delete item</span></ModalHeader>
        <ModalBody>
          <p id="modal-content">
            Are you sure you want to delete this item?
          </p>

          <div style={{ display: 'flex', gap: '8px', justifyContent: 'end' }}>
            <Button emphasis={ BUTTON_EMPHASIS.low }>
              Cancel
            </Button>

            <Button emphasis={ BUTTON_EMPHASIS.high } status={ BUTTON_STATUS.critical }>
              Delete
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const AccessibilityAriaLabelledBy: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent
        aria-describedby="modal-content"
        aria-labelledby="modal-title">
        <ModalHeader><span id="modal-title">Delete item</span></ModalHeader>
        <ModalBody>
          <p id="modal-content">
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const AccessibilityAriaLabel: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent
        aria-describedby="modal-content"
        aria-label="Modal Content">
        <ModalHeader>Modal header</ModalHeader>
        <ModalBody id="modal-content">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const AccessibilityBadPracticesAria: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent>
        <ModalHeader><span id="modal-title">Delete item</span></ModalHeader>
        <ModalBody>
          <p id="modal-content">
            Are you sure you want to delete this item? This action cannot be undone.
          </p>
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const Overview: Story = {
  tags: ['!dev'],
  parameters: {
    layout: 'centered',
  },
  render: ({}) => (
    <Modal>
      <ModalTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.medium }>
          Trigger Modal
        </Button>
      </ModalTrigger>

      <ModalContent>
        <ModalHeader>
          <Text as="span" preset={ TEXT_PRESET.heading4 }>
            Overview
          </Text>
        </ModalHeader>
        <ModalBody>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </ModalBody>
      </ModalContent>
    </Modal>
  ),
};

export const ThemeGenerator: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['!dev'],
  render: ({}) => (
    <div style={{ display: 'flex', flexFlow: 'row', gap: '12px' }}>
      <Modal>
        <ModalTrigger asChild>
          <Button emphasis={ BUTTON_EMPHASIS.high }>Default</Button>
        </ModalTrigger>
        <ModalContent createPortal={ false }>
          <ModalHeader>Default</ModalHeader>
          <ModalBody>Default</ModalBody>
        </ModalContent>
      </Modal>

      <Modal>
        <ModalTrigger asChild>
          <Button emphasis={ BUTTON_EMPHASIS.high }>Non dismissible</Button>
        </ModalTrigger>
        <ModalContent createPortal={ false } dismissible={ false }>
          <ModalHeader>Non dismissible</ModalHeader>
          <ModalBody>Non dismissible</ModalBody>
        </ModalContent>
      </Modal>

      <Modal>
        <ModalTrigger asChild>
          <Button emphasis={ BUTTON_EMPHASIS.high } status={ BUTTON_STATUS.critical }>Critical</Button>
        </ModalTrigger>
        <ModalContent createPortal={ false } role="alertdialog">
          <ModalHeader>Critical</ModalHeader>
          <ModalBody>Critical</ModalBody>
        </ModalContent>
      </Modal>
    </div>
  ),
};
`;export{e as default};