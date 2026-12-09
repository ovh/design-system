import { Tooltip, TooltipContent, TooltipTrigger } from '../../src';

export default {
  component: Tooltip,
  title: 'Tests accessibility',
};

export const description = () => (
  <Tooltip>
    <TooltipTrigger>
      Shipping
    </TooltipTrigger>

    <TooltipContent createPortal={ false }>
      Free above 50 €
    </TooltipContent>
  </Tooltip>
);

export const descriptionWithContentId = () => (
  <Tooltip>
    <TooltipTrigger>
      Shipping
    </TooltipTrigger>

    <TooltipContent
      createPortal={ false }
      id="shipping-info">
      Free above 50 €
    </TooltipContent>
  </Tooltip>
);
