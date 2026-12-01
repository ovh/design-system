import { Tooltip, TooltipContent, TooltipTrigger } from '../../src';

export default {
  component: Tooltip,
  title: 'Tests rendering',
};

export const defaultPosition = () => (
  // Room above the trigger: without it, the flip opens the content below and the default position cannot be read.
  <div style={{ paddingTop: '200px' }}>
    <Tooltip open>
      <TooltipTrigger>
        Show tooltip
      </TooltipTrigger>
      <TooltipContent
        createPortal={ false }
        data-testid="default-position">
        This is the tooltip content
      </TooltipContent>
    </Tooltip>
  </div>
);
