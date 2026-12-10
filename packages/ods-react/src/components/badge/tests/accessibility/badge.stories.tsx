import { ICON_NAME, Icon } from '../../../icon/src';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../tooltip/src';
import { BADGE_STATUS, Badge } from '../../src';

export default {
  component: Badge,
  title: 'Tests accessibility',
};

export const AlternativeGrouping = () => (
  <div role="list">
    <Badge role="listitem">
      Item 1
    </Badge>

    <Badge role="listitem">
      Item 2
    </Badge>
  </div>
);

export const Grouping = () => (
  <ul>
    <li>
      <Badge>
        Item 1
      </Badge>
    </li>

    <li>
      <Badge>
        Item 2
      </Badge>
    </li>
  </ul>
);

export const IconOnly = () => (
  <Badge>
    <Icon
      aria-label="Promotion"
      name={ ICON_NAME.tag }
      role="img" />
  </Badge>
);

export const WithTooltip = () => (
  <Tooltip open>
    <TooltipTrigger asChild>
      <Badge
        aria-labelledby="badge-tooltip"
        status={ BADGE_STATUS.promotion }>
        <Icon name={ ICON_NAME.tag } />
      </Badge>
    </TooltipTrigger>

    <TooltipContent id="badge-tooltip">
      Promotion valid from November 22 to 26
    </TooltipContent>
  </Tooltip>
);
