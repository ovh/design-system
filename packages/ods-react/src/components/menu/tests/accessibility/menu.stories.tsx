import { BUTTON_EMPHASIS, Button } from '../../../button/src';
import { ICON_NAME, Icon } from '../../../icon/src';
import { Menu, MenuContent, MenuGroup, MenuGroupLabel, MenuItem, MenuSubmenu, MenuTrigger } from '../../src';

export default {
  component: Menu,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Menu open>
    <MenuTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Open menu
      </Button>
    </MenuTrigger>
    <MenuContent>
      <MenuItem value="profile">Profile</MenuItem>
      <MenuItem value="settings">Settings</MenuItem>
      <MenuItem value="logout">Logout</MenuItem>
    </MenuContent>
  </Menu>
);

export const Disabled = () => (
  <Menu open>
    <MenuTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Open menu
      </Button>
    </MenuTrigger>
    <MenuContent>
      <MenuItem value="profile">Profile</MenuItem>
      <MenuItem disabled value="settings">Settings</MenuItem>
      <MenuItem value="logout">Logout</MenuItem>
    </MenuContent>
  </Menu>
);

export const Group = () => (
  <Menu open>
    <MenuTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Open menu
      </Button>
    </MenuTrigger>
    <MenuContent>
      <MenuGroup>
        <MenuGroupLabel>Account</MenuGroupLabel>
        <MenuItem value="profile">Profile</MenuItem>
        <MenuItem value="billing">Billing</MenuItem>
      </MenuGroup>
      <MenuGroup>
        <MenuGroupLabel>Support</MenuGroupLabel>
        <MenuItem value="help">Help center</MenuItem>
        <MenuItem value="contact">Contact support</MenuItem>
      </MenuGroup>
    </MenuContent>
  </Menu>
);

export const IconTrigger = () => (
  <Menu open>
    <MenuTrigger asChild>
      <Icon aria-label="Actions" name={ ICON_NAME.ellipsisVertical } />
    </MenuTrigger>
    <MenuContent>
      <MenuItem value="profile">Profile</MenuItem>
      <MenuItem value="settings">Settings</MenuItem>
      <MenuItem value="logout">Logout</MenuItem>
    </MenuContent>
  </Menu>
);

export const Nested = () => (
  <Menu open>
    <MenuTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Open menu
      </Button>
    </MenuTrigger>
    <MenuContent>
      <MenuItem value="new">New</MenuItem>
      <MenuItem value="open">Open</MenuItem>
      <MenuSubmenu open>
        <MenuTrigger>Share</MenuTrigger>
        <MenuContent>
          <MenuItem value="email">Email</MenuItem>
          <MenuItem value="message">Message</MenuItem>
        </MenuContent>
      </MenuSubmenu>
    </MenuContent>
  </Menu>
);
