import { Badge, Text } from '@ovhcloud/ods-react';
import { type ReactElement, type ReactNode } from 'react';
import { type TextMediaBaseProp } from './TextMedia.types';
import { type WebsiteAction } from '../../constants/action';
import { ActionLink } from '../../shared';
import styles from './TextMediaBody.module.scss';

type TextMediaBodyProp = Pick<TextMediaBaseProp, 'description' | 'headingLevel' | 'title'> & {
  badges?: ReactNode[],
  primaryAction?: WebsiteAction,
  secondaryAction?: WebsiteAction,
};

/** The text of a section, shared by the variants. Badges and actions are rendered only when given. */
const TextMediaBody = ({
  badges,
  description,
  headingLevel = 2,
  primaryAction,
  secondaryAction,
  title,
}: TextMediaBodyProp): ReactElement => (
  <div className={styles['text-media-body']}>
    <Text as={headingLevel === 3 ? 'h3' : 'h2'} className={styles['text-media-body__title']} preset="heading-3">
      {title}
    </Text>

    {badges && badges.length > 0 && (
      <ul className={styles['text-media-body__badges']}>
        {badges.map((badge, index) => (
          <li key={index}>
            <Badge status="neutral">{badge}</Badge>
          </li>
        ))}
      </ul>
    )}

    {description && (
      <Text as="div" className={styles['text-media-body__description']} preset="paragraph">
        {description}
      </Text>
    )}

    {(primaryAction || secondaryAction) && (
      <div className={styles['text-media-body__actions']}>
        {primaryAction && <ActionLink {...primaryAction} emphasis="high" />}
        {secondaryAction && <ActionLink {...secondaryAction} emphasis="medium" />}
      </div>
    )}
  </div>
);

export { TextMediaBody, type TextMediaBodyProp };
