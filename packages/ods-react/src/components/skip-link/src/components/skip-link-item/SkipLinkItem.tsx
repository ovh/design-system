import { type ComponentPropsWithRef, type FC, type JSX, type MouseEvent, forwardRef } from 'react';
import { Link } from '../../../../link/src';
import { focusTarget } from '../../controller/skip-link';
import style from './skipLinkItem.module.scss';

interface SkipLinkItemProp extends ComponentPropsWithRef<'a'> {
  /**
   * The anchor of the page region to reach, like '#main'.
   */
  href: string,
}

const SkipLinkItem: FC<SkipLinkItemProp> = forwardRef(({
  onClick,
  ...props
}, ref): JSX.Element => {
  function onLinkClick(event: MouseEvent<HTMLAnchorElement>): void {
    onClick?.(event);

    // A modified click keeps its native behavior, like opening a new tab.
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    if (focusTarget(event.currentTarget, style['skip-link-target'])) {
      event.preventDefault();
    }
  }

  return (
    <li>
      <Link
        data-ods="skip-link-item"
        onClick={ onLinkClick }
        ref={ ref }
        { ...props } />
    </li>
  );
});

SkipLinkItem.displayName = 'SkipLinkItem';

export {
  SkipLinkItem,
  type SkipLinkItemProp,
};
