import { ICON_NAME } from '../../../icon/src';
import { MESSAGE_EMPHASES, MESSAGE_STATUS, MESSAGE_STATUSES, Message, MessageBody, MessageIcon } from '../../src';

export default {
  component: Message,
  title: 'Tests accessibility',
};

const STATUS_ICON = {
  accent: ICON_NAME.lightbulb,
  critical: ICON_NAME.hexagonExclamation,
  information: ICON_NAME.circleInfo,
  neutral: ICON_NAME.email,
  success: ICON_NAME.circleCheck,
  warning: ICON_NAME.triangleExclamation,
};

export const AlternativeGrouping = () => (
  <div
    role="list"
    style={{ display: 'flex', flexFlow: 'column', rowGap: '8px' }}>
    <Message role="listitem">
      <MessageIcon name={ ICON_NAME.circleCheck } />

      <MessageBody>
        Your changes have been saved.
      </MessageBody>
    </Message>

    <Message
      role="listitem"
      status={ MESSAGE_STATUS.warning }>
      <MessageIcon name={ ICON_NAME.triangleExclamation } />

      <MessageBody>
        Some fields need your attention.
      </MessageBody>
    </Message>
  </div>
);

export const Grouping = () => (
  <ul style={{ display: 'flex', flexFlow: 'column', listStyle: 'none', margin: 0, padding: 0, rowGap: '8px' }}>
    <li>
      <Message>
        <MessageIcon name={ ICON_NAME.circleCheck } />

        <MessageBody>
          Your changes have been saved.
        </MessageBody>
      </Message>
    </li>

    <li>
      <Message status={ MESSAGE_STATUS.warning }>
        <MessageIcon name={ ICON_NAME.triangleExclamation } />

        <MessageBody>
          Some fields need your attention.
        </MessageBody>
      </Message>
    </li>
  </ul>
);

export const Roles = () => (
  <div style={{ display: 'flex', flexFlow: 'column', gap: '8px' }}>
    <div role="alert">
      <Message status={ MESSAGE_STATUS.critical }>
        <MessageIcon name={ ICON_NAME.hexagonExclamation } />

        <MessageBody>
          The payment failed.
        </MessageBody>
      </Message>
    </div>

    <div role="status">
      <Message>
        <MessageIcon name={ ICON_NAME.circleInfo } />

        <MessageBody>
          Your invoice is available.
        </MessageBody>
      </Message>
    </div>
  </div>
);

export const Statuses = () => (
  <ul style={{ display: 'flex', flexFlow: 'column', listStyle: 'none', margin: 0, padding: 0, rowGap: '8px' }}>
    {
      MESSAGE_EMPHASES.flatMap((emphasis) => MESSAGE_STATUSES.map((status) => (
        <li key={ `${emphasis}-${status}` }>
          <Message
            emphasis={ emphasis }
            status={ status }>
            <MessageIcon name={ STATUS_ICON[status] } />

            <MessageBody>
              { `${status} message, ${emphasis} emphasis` }
            </MessageBody>
          </Message>
        </li>
      )))
    }
  </ul>
);
