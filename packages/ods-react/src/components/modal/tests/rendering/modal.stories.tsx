import { Modal, ModalBody, ModalContent } from '../../src';

export default {
  component: Modal,
  title: 'Tests rendering',
};

export const overlayShadow = () => (
  <Modal open>
    <ModalContent data-testid="overlay-shadow">
      <ModalBody>Content</ModalBody>
    </ModalContent>
  </Modal>
);

export const role = () => (
  <>
    <Modal>
      <ModalContent data-testid="default-role">
        <ModalBody>Dialog</ModalBody>
      </ModalContent>
    </Modal>

    <Modal>
      <ModalContent
        data-testid="alertdialog-role"
        role="alertdialog">
        <ModalBody>Alert dialog</ModalBody>
      </ModalContent>
    </Modal>
  </>
);
