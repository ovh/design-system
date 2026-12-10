import { BUTTON_EMPHASIS, BUTTON_STATUS, Button } from '../../../button/src';
import { Divider } from '../../../divider/src';
import { ICON_NAME, Icon } from '../../../icon/src';
import { Popover, PopoverContent, PopoverTrigger } from '../../src';

export default {
  component: Popover,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Popover open>
    <PopoverTrigger>
      Show popover
    </PopoverTrigger>

    <PopoverContent aria-label="Example popover">
      This is the popover content
    </PopoverContent>
  </Popover>
);

export const WithMenu = () => (
  <Popover open>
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
          role="menuitem"
          status={ BUTTON_STATUS.critical }>
          Sign out
        </Button>
      </div>
    </PopoverContent>
  </Popover>
);
