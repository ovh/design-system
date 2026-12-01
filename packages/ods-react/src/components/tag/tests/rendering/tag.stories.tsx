import { TAG_SIZE, TAG_STATUS, TAG_STATUSES, Tag, type TagStatus } from '../../src';

export default {
  component: Tag,
  title: 'Tests rendering',
};

export const sizes = () => (
  <>
    <Tag data-testid="size-md" size={ TAG_SIZE.md }>MD</Tag>
    <Tag data-testid="size-lg" size={ TAG_SIZE.lg }>LG</Tag>
  </>
);

export const statuses = () => (
  <>
    <Tag
      data-testid="status-none"
      status={ 'none' as TagStatus }>
      None
    </Tag>

    {
      TAG_STATUSES.map((status) => (
        <Tag
          data-testid={ `status-${status}` }
          key={ status }
          status={ status }>
          { status }
        </Tag>
      ))
    }
  </>
);
