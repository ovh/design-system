import { Tooltip as VendorTooltip } from '@ark-ui/react/tooltip';
import { type FC, type JSX, type PropsWithChildren } from 'react';
import { TOOLTIP_POSITION } from '../../constants/tooltip-position';
import { TooltipProvider, type TooltipRootProp, useTooltip } from '../../contexts/useTooltip';

interface TooltipProp extends TooltipRootProp {}

const TooltipRoot: FC<PropsWithChildren<TooltipProp>> = ({
  children,
  closeDelay = 50,
  onOpenChange,
  open,
  openDelay = 0,
  overlayConfig,
  ...props
}): JSX.Element => {
  const { contentId, triggerId } = useTooltip();

  return (
    <VendorTooltip.Root
      closeDelay={ closeDelay }
      closeOnClick={ false }
      closeOnPointerDown={ false }
      closeOnScroll={ false }
      ids={{
        content: contentId,
        trigger: triggerId,
      }}
      interactive={ true }
      onOpenChange={ onOpenChange }
      open={ open }
      openDelay={ openDelay }
      positioning={{
        flip: overlayConfig?.flip,
        gutter: overlayConfig?.gutter,
        placement: overlayConfig?.position || TOOLTIP_POSITION.top,
        sameWidth: overlayConfig?.sameWidth,
      }}
      { ...props }>
      { children }
    </VendorTooltip.Root>
  );
};

const Tooltip: FC<PropsWithChildren<TooltipProp>> = ({
  positionerStyle,
  ...props
}): JSX.Element => {
  return (
    <TooltipProvider positionerStyle={ positionerStyle }>
      <TooltipRoot { ...props } />
    </TooltipProvider>
  );
};

Tooltip.displayName = 'Tooltip';

export {
  Tooltip,
  type TooltipProp,
};
