import { TEXT_PRESET, Text } from '../../../text/src';
import { Medium } from '../../src';

export default {
  component: Medium,
  title: 'Tests accessibility',
};

// Inline, so that the story does not depend on the network.
const src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="160" height="90"%3E%3Crect width="160" height="90" fill="%23336"/%3E%3C/svg%3E';

export const Caption = () => (
  <figure>
    <Medium
      alt="NASA Computer room"
      src={ src } />

    <figcaption>
      <Text preset={ TEXT_PRESET.caption }>
        © Copyright National Aeronautics and Space Administration
      </Text>
    </figcaption>
  </figure>
);

export const Default = () => (
  <Medium
    alt="NASA Computer room"
    src={ src } />
);
