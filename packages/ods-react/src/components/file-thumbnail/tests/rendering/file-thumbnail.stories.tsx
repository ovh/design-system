import { FileThumbnail } from '../../src';

export default {
  component: FileThumbnail,
  title: 'Tests rendering',
};

const dummyFile = new File(['foo'], 'foo.txt', { type: 'text/plain' });

export const disabledReadOnly = () => (
  <FileThumbnail
    disabled
    file={ dummyFile }
    readOnly />
);

export const notDismissible = () => (
  <FileThumbnail
    dismissible={ false }
    file={ dummyFile } />
);

export const readOnly = () => (
  <FileThumbnail
    file={ dummyFile }
    readOnly />
);

export const readOnlyProgress = () => (
  <FileThumbnail
    file={ dummyFile }
    progress={ 0 }
    readOnly />
);

export const render = () => (
  <FileThumbnail file={ dummyFile } />
);
