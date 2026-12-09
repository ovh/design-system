import { Portal } from '@ark-ui/react/portal';
import { Tooltip, useTooltipContext } from '@ark-ui/react/tooltip';
import classNames from 'classnames';
import { type ComponentPropsWithRef, type FC, type JSX, forwardRef, useEffect } from 'react';
import { useTooltip } from '../../contexts/useTooltip';
import style from './tooltipContent.module.scss';

interface TooltipContentProp extends ComponentPropsWithRef<'div'> {
  /**
   * Whether the component should be rendered in the DOM close to the body tag.
   */
  createPortal?: boolean,
  /**
   * Whether the component displays an arrow pointing to the trigger.
   */
  withArrow?: boolean,
}

const TooltipContent: FC<TooltipContentProp> = forwardRef(({
  children,
  className,
  createPortal = true,
  withArrow = false,
  ...props
}, ref): JSX.Element => {
  const { open } = useTooltipContext();
  const { positionerStyle, setContentId } = useTooltip();

  // zag builds the trigger aria-describedby from `ids.content` (see Tooltip): a custom id must
  // reach it, or the trigger points to the generated id the content no longer has.
  useEffect(() => {
    setContentId(props.id);
  }, [props.id, setContentId]);

  return (
    <Portal disabled={ !createPortal }>
      <Tooltip.Positioner style={{
        zIndex: 'var(--ods-semantic-z-index-dropdown)',
        ...(positionerStyle || {}),
      }}>
        <Tooltip.Content
          className={ classNames(style['tooltip-content'], className) }
          data-ods="tooltip-content"
          ref={ ref }
          { ...props }
          style={{
            ...props.style,
            ...(!open ? { display: 'none' } : {}),
          }}>
          {
            withArrow &&
            <Tooltip.Arrow className={ style['tooltip-content__arrow']} />
          }

          { children }
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Portal>
  );
});

TooltipContent.displayName = 'TooltipContent';

export {
  TooltipContent,
  type TooltipContentProp,
};
