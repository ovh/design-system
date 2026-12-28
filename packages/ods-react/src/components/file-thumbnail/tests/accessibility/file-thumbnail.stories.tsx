import { FileThumbnail } from '../../src';

export default {
  component: FileThumbnail,
  title: 'Tests accessibility',
};

const file = new File(['foo'], 'invoice.pdf', { type: 'application/pdf' });

export const Default = () => (
  <div role="list">
    <div role="listitem">
      <FileThumbnail file={ file } />
    </div>
  </div>
);

export const Disabled = () => (
  <div role="list">
    <div role="listitem">
      <FileThumbnail
        disabled
        file={ file } />
    </div>
  </div>
);

export const Error = () => (
  <div role="list">
    <div role="listitem">
      <FileThumbnail
        error="Something went wrong"
        file={ file } />
    </div>
  </div>
);

export const Progress = () => (
  <div role="list">
    <div role="listitem">
      <FileThumbnail
        file={ file }
        progress={ 45 } />
    </div>
  </div>
);

export const ReadOnly = () => (
  <div role="list">
    <div role="listitem">
      <FileThumbnail
        file={ file }
        readOnly />
    </div>
  </div>
);
