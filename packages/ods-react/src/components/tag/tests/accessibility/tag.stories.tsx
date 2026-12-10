import { TAG_STATUS, Tag } from '../../src';

export default {
  component: Tag,
  title: 'Tests accessibility',
};

export const AriaRoles = () => (
  <div role="list">
    <div role="listitem">
      <Tag aria-label="Remove Design">Design</Tag>
    </div>

    <div role="listitem">
      <Tag aria-label="Remove Development">Development</Tag>
    </div>
  </div>
);

export const Disabled = () => (
  <ul>
    <li>
      <Tag aria-label="Remove Design" disabled>Design</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Development" disabled>Development</Tag>
    </li>
  </ul>
);

export const List = () => (
  <ul>
    <li>
      <Tag aria-label="Remove Design">Design</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Development">Development</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Accessibility">Accessibility</Tag>
    </li>
  </ul>
);

export const Status = () => (
  <ul>
    <li>
      <Tag aria-label="Remove Accent" status={ TAG_STATUS.accent }>Accent</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Critical" status={ TAG_STATUS.critical }>Critical</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Information" status={ TAG_STATUS.information }>Information</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Neutral" status={ TAG_STATUS.neutral }>Neutral</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Success" status={ TAG_STATUS.success }>Success</Tag>
    </li>

    <li>
      <Tag aria-label="Remove Warning" status={ TAG_STATUS.warning }>Warning</Tag>
    </li>
  </ul>
);
