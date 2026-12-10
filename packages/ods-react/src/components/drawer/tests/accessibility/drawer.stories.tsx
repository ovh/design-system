import { BUTTON_EMPHASIS, Button } from '../../../button/src';
import { Drawer, DrawerBody, DrawerContent, DrawerTrigger } from '../../src';

export default {
  component: Drawer,
  title: 'Tests accessibility',
};

export const AriaLabel = () => (
  <Drawer defaultOpen>
    <DrawerTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Trigger Drawer
      </Button>
    </DrawerTrigger>

    <DrawerContent
      aria-describedby="drawer-content"
      aria-label="My drawer">
      <DrawerBody id="drawer-content">
        The drawer content
      </DrawerBody>
    </DrawerContent>
  </Drawer>
);

export const AriaLabelledBy = () => (
  <Drawer defaultOpen>
    <DrawerTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Trigger Drawer
      </Button>
    </DrawerTrigger>

    <DrawerContent
      aria-describedby="drawer-content"
      aria-labelledby="drawer-title">
      <DrawerBody>
        <h2 id="drawer-title">
          My drawer
        </h2>

        <p id="drawer-content">
          The drawer content
        </p>
      </DrawerBody>
    </DrawerContent>
  </Drawer>
);

export const Backdrop = () => (
  <Drawer backdrop defaultOpen>
    <DrawerTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Trigger Drawer
      </Button>
    </DrawerTrigger>

    <DrawerContent
      aria-describedby="drawer-content"
      aria-label="My drawer">
      <DrawerBody id="drawer-content">
        The drawer content
      </DrawerBody>
    </DrawerContent>
  </Drawer>
);
