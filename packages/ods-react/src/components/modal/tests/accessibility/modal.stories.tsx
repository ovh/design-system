import { type JSX } from 'react';
import { BUTTON_EMPHASIS, BUTTON_STATUS, Button } from '../../../button/src';
import { Modal, ModalBody, ModalContent, ModalHeader, ModalTrigger } from '../../src';

export default {
  component: Modal,
  // As tall as a page: the scroll lock clips a story-high body, and axe would no longer see the modal as open.
  decorators: [(story: () => JSX.Element) => <div style={{ minHeight: '100vh' }}>{ story() }</div>],
  title: 'Tests accessibility',
};

export const AlertDialog = () => (
  <Modal defaultOpen>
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
);

export const AriaLabel = () => (
  <Modal defaultOpen>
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
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </ModalBody>
    </ModalContent>
  </Modal>
);

export const AriaLabelledBy = () => (
  <Modal defaultOpen>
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
);

export const NonDismissible = () => (
  <Modal defaultOpen>
    <ModalTrigger asChild>
      <Button emphasis={ BUTTON_EMPHASIS.high }>
        Trigger Modal
      </Button>
    </ModalTrigger>

    <ModalContent
      aria-describedby="modal-content"
      aria-labelledby="modal-title"
      dismissible={ false }>
      <ModalHeader><span id="modal-title">Non dismissible</span></ModalHeader>
      <ModalBody id="modal-content">
        My modal content
      </ModalBody>
    </ModalContent>
  </Modal>
);
