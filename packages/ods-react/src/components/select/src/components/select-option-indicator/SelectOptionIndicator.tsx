import { type FC, type JSX } from 'react';
import style from './selectOptionIndicator.module.scss';

interface SelectOptionIndicatorProp {
  'data-state'?: string,
  disabled?: boolean,
}

const SelectOptionIndicator: FC<SelectOptionIndicatorProp> = ({
  disabled,
  ...props
}): JSX.Element => {
  // The props Zag gives the indicator (aria-hidden included) are dropped: only data-state is kept.
  return (
    <span
      aria-hidden="true"
      className={ style['select-option-indicator'] }
      data-disabled={ disabled ? true : undefined }
      data-state={ props['data-state'] } />
  );
};

SelectOptionIndicator.displayName = 'SelectOptionIndicator';

export {
  SelectOptionIndicator,
  type SelectOptionIndicatorProp,
};
