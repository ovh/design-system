import { type FC, type JSX, forwardRef } from 'react';
import { composeEventHandlers } from '../../../../../utils/event';
import { BUTTON_EMPHASIS, BUTTON_SIZE, Button, type ButtonProp } from '../../../../button/src';
import { useQueryFilter } from '../../contexts/useQueryFilter';

interface QueryFilterClearProp extends ButtonProp {}

const QueryFilterClear: FC<QueryFilterClearProp> = forwardRef(({
  children,
  className,
  onClick,
  ...props
}, ref): JSX.Element => {
  const { removeAllTags, tags } = useQueryFilter();

  if (!tags.length) {
    return <></>;
  }

  return (
    <Button
      className={ className }
      data-ods="query-filter-clear"
      emphasis={ BUTTON_EMPHASIS.low }
      onClick={ composeEventHandlers(onClick, removeAllTags) }
      ref={ ref }
      size={ BUTTON_SIZE.xs }
      { ...props }>
      { children }
    </Button>
  );
});

QueryFilterClear.displayName = 'QueryFilterClear';

export {
  QueryFilterClear,
  type QueryFilterClearProp,
};
