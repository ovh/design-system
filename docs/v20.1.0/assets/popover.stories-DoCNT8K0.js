var e=`import { type Meta, type StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { BUTTON_EMPHASIS, BUTTON_STATUS, Button } from '../../../../ods-react/src/components/button/src';
import { Divider } from '../../../../ods-react/src/components/divider/src';
import { ICON_NAME, Icon } from '../../../../ods-react/src/components/icon/src';
import { POPOVER_POSITION, Popover, type PopoverProp, PopoverContent, PopoverTrigger } from '../../../../ods-react/src/components/popover/src';
import { TEXT_PRESET, Text } from '../../../../ods-react/src/components/text/src';
import { excludeFromDemoControls } from '../../support/controls';
import { staticSourceRenderConfig } from '../../support/source';

type Story = StoryObj<PopoverProp>;

const meta: Meta<PopoverProp> = {
  argTypes: excludeFromDemoControls(['autoFocus', 'onOpenChange', 'onPositionChange', 'open', 'overlayConfig', 'positionerStyle', 'triggerId']),
  component: Popover,
  subcomponents: { PopoverContent, PopoverTrigger },
  title: 'React Components/Popover',
};

export default meta;

export const AnatomyTech: Story = {
  tags: ['!dev'],
  render: ({}) => (
    <Popover
      open={ true }
      overlayConfig={{
        flip: false,
        position: POPOVER_POSITION.top,
      }}>
      <PopoverTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Popover trigger
        </Button>
      </PopoverTrigger>

      <PopoverContent createPortal={ false }>
        This is the popover content
      </PopoverContent>
    </Popover>
  ),
};

export const Default: Story = {
  globals: {
    imports: \`import { Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Popover>
      <PopoverTrigger>
        Show popover
      </PopoverTrigger>

      <PopoverContent aria-label="Example popover">
        This is the popover content
      </PopoverContent>
    </Popover>
  ),
};

export const CustomTrigger: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, Button, Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Custom Trigger
        </Button>
      </PopoverTrigger>

      <PopoverContent aria-label="Example popover">
        This is the popover content
      </PopoverContent>
    </Popover>
  ),
};

export const Controlled: Story = {
  decorators: [(story) => <div style={{ display: 'flex', flexFlow: 'row', gap: '8px', alignItems: 'center' }}>{ story() }</div>],
  globals: {
    imports: \`import { BUTTON_EMPHASIS, ICON_NAME, Button, Icon, Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';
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

    function togglePopover() {
      setIsOpen((isOpen) => !isOpen);
    }

    return (
      <>
        <Button emphasis={ BUTTON_EMPHASIS.high } onClick={ togglePopover }>
          Toggle popover
        </Button>

        <Popover open={ isOpen }>
          <PopoverTrigger asChild>
            <Icon aria-label="Settings" name={ ICON_NAME.cog } />
          </PopoverTrigger>

          <PopoverContent
            aria-label="Example popover"
            withArrow>
            This is the popover content
          </PopoverContent>
        </Popover>
      </>
    );
  },
};

export const SameWidth: Story = {
  globals: {
    imports: \`import { Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Popover overlayConfig={{ sameWidth: true }}>
      <PopoverTrigger>
        Show popover that will take this width as reference
      </PopoverTrigger>

      <PopoverContent aria-label="Example popover">
        The popover content
      </PopoverContent>
    </Popover>
  ),
};

export const Overview: Story = {
  tags: ['!dev'],
  parameters: {
    layout: 'centered',
  },
  render: ({}) => (
    <Popover>
      <PopoverTrigger asChild>
        <Button emphasis={ BUTTON_EMPHASIS.high }>
          Show popover
        </Button>
      </PopoverTrigger>

      <PopoverContent aria-label="Example popover">
        This is the popover content
      </PopoverContent>
    </Popover>
  ),
};

export const Grid: StoryObj = {
  decorators: [(story) => (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gridTemplateRows: 'repeat(3, 1fr)',
      gap: '20px',
      padding: '50px 150px',
    }}>
      { story() }
    </div>
  )],
  globals: {
    imports: \`import { Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <>
      <Popover overlayConfig={{ position: 'top-start' }}>
        <PopoverTrigger>
          Top Left
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Top Left popover
        </PopoverContent>
      </Popover>

      <Popover overlayConfig={{ position: 'top' }}>
        <PopoverTrigger>
          Top
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Top popover
        </PopoverContent>
      </Popover>

      <Popover overlayConfig={{ position: 'top-end' }}>
        <PopoverTrigger>
          Top Right
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Top Right popover
        </PopoverContent>
      </Popover>

      <Popover overlayConfig={{ position: 'left' }}>
        <PopoverTrigger>
          Middle Left
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Middle Left popover
        </PopoverContent>
      </Popover>

      <div />

      <Popover overlayConfig={{ position: 'right' }}>
        <PopoverTrigger>
          Middle Right
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Middle Right popover
        </PopoverContent>
      </Popover>

      <Popover overlayConfig={{ position: 'bottom-start' }}>
        <PopoverTrigger>
          Bottom Left
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Bottom Left popover
        </PopoverContent>
      </Popover>

      <Popover overlayConfig={{ position: 'bottom' }}>
        <PopoverTrigger>
          Bottom
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Bottom popover
        </PopoverContent>
      </Popover>

      <Popover overlayConfig={{ position: 'bottom-end' }}>
        <PopoverTrigger>
          Bottom Right
        </PopoverTrigger>
        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Bottom Right popover
        </PopoverContent>
      </Popover>
    </>
  ),
};

export const ZIndex: Story = {
  globals: {
    imports: \`import { ICON_NAME, Icon, POPOVER_POSITION, Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <>
      <span>Default Z-axis order:</span>

      <Popover open>
        <PopoverTrigger asChild>
          <Icon aria-label="More information" name={ ICON_NAME.circleInfo } style={{ fontSize: '24px' }} />
        </PopoverTrigger>

        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Back
        </PopoverContent>
      </Popover>

      <Popover open>
        <PopoverTrigger asChild>
          <Icon aria-label="More information" name={ ICON_NAME.circleInfo } style={{ fontSize: '24px' }} />
        </PopoverTrigger>

        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Front
        </PopoverContent>
      </Popover>

      <br />

      <span>Custom Z-axis order:</span>

      <Popover
        open
        overlayConfig={{ position: POPOVER_POSITION.bottom }}
        positionerStyle={{ zIndex: 'calc(var(--ods-semantic-z-index-dropdown) + 1)'}}>
        <PopoverTrigger asChild>
          <Icon aria-label="More information" name={ ICON_NAME.circleInfo } style={{ fontSize: '24px' }} />
        </PopoverTrigger>

        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Front
        </PopoverContent>
      </Popover>

      <Popover
        open
        overlayConfig={{ position: POPOVER_POSITION.bottom }}>
        <PopoverTrigger asChild>
          <Icon aria-label="More information" name={ ICON_NAME.circleInfo } style={{ fontSize: '24px' }} />
        </PopoverTrigger>

        <PopoverContent
          aria-label="Example popover"
          withArrow>
          Back
        </PopoverContent>
      </Popover>
    </>
  ),
};

export const ThemeGenerator: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['!dev'],
  render: ({}) => (
    <div style={{ display: 'flex', flexFlow: 'row wrap', gap: '12px' }}>
      <Popover>
        <PopoverTrigger asChild>
          <Button emphasis={ BUTTON_EMPHASIS.high }>Default</Button>
        </PopoverTrigger>
        <PopoverContent createPortal={ false }>This is the popover content</PopoverContent>
      </Popover>

      <Popover>
        <PopoverTrigger asChild>
          <Button emphasis={ BUTTON_EMPHASIS.high }>With Arrow</Button>
        </PopoverTrigger>
        <PopoverContent createPortal={ false } withArrow>This is the popover content</PopoverContent>
      </Popover>
    </div>
  ),
};

export const AccessibilityAriaLabelledBy: Story = {
  globals: {
    imports: \`import { TEXT_PRESET, Popover, PopoverContent, PopoverTrigger, Text } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Popover>
      <PopoverTrigger>
        Shipping details
      </PopoverTrigger>

      <PopoverContent aria-labelledby="popover-shipping-title">
        <Text
          as="span"
          id="popover-shipping-title"
          preset={ TEXT_PRESET.heading6 }>
          Shipping
        </Text>

        <Text preset={ TEXT_PRESET.paragraph }>
          Free above 50 €, delivered in 2 to 3 working days.
        </Text>
      </PopoverContent>
    </Popover>
  ),
};

export const AccessibilityWithMenu: Story = {
  globals: {
    imports: \`import { BUTTON_EMPHASIS, BUTTON_STATUS, ICON_NAME, Button, Divider, Icon, Popover, PopoverContent, PopoverTrigger } from '@ovhcloud/ods-react';\`,
  },
  tags: ['!dev'],
  render: ({}) => (
    <Popover>
      <PopoverTrigger
        aria-haspopup="menu"
        asChild>
        <Button aria-label="Profile" emphasis={ BUTTON_EMPHASIS.high }>
          <Icon name={ ICON_NAME.ellipsisVertical } />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        aria-label="Profile menu"
        withArrow>
        <div
          role="menu"
          style={{ display: 'flex', flexDirection: 'column' }}>
          <Button
            emphasis={ BUTTON_EMPHASIS.low }
            role="menuitem">
            Information
          </Button>

          <Button
            emphasis={ BUTTON_EMPHASIS.low }
            role="menuitem">
            Notifications
          </Button>

          <Divider style={{ width: '100%' }} />

          <Button
            emphasis={ BUTTON_EMPHASIS.low }
            status={ BUTTON_STATUS.critical }
            role="menuitem">
            Sign out
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
};
`;export{e as default};