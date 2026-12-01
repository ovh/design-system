import classNames from 'classnames';
import { type ReactElement } from 'react';
import { type WebsiteAction } from '../constants/action';
import styles from './ActionLink.module.scss';

type ActionLinkProp = WebsiteAction & {
  /** `high` is the filled primary look, `medium` the outlined secondary look. */
  emphasis?: 'high' | 'medium',
};

/** A call to action as an anchor styled like an ODS button. Every attribute of the action is forwarded. */
const ActionLink = ({ className, emphasis = 'high', label, ...props }: ActionLinkProp): ReactElement => (
  <a
    {...props}
    className={classNames(styles['action-link'], styles[`action-link--${emphasis}`], className)}
  >
    {label}
  </a>
);

export { ActionLink, type ActionLinkProp };
