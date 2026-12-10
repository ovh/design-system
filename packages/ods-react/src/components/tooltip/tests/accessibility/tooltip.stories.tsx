import { ICON_NAME, Icon } from '../../../icon/src';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../src';

export default {
  component: Tooltip,
  title: 'Tests accessibility',
};

export const Description = () => (
  <Tooltip>
    <TooltipTrigger>
      Shipping
    </TooltipTrigger>

    <TooltipContent createPortal={ false }>
      Free above 50 €
    </TooltipContent>
  </Tooltip>
);

export const DescriptionWithContentId = () => (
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

export const IconTrigger = () => (
  <div style={{ paddingTop: '100px' }}>
    <Tooltip open>
      <TooltipTrigger asChild>
        <Icon
          aria-label="Shipping"
          name={ ICON_NAME.circleInfo }
          role="img"
          style={{ fontSize: '24px' }} />
      </TooltipTrigger>

      <TooltipContent>
        Free above 50 €
      </TooltipContent>
    </Tooltip>
  </div>
);
