import { Badge } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement } from 'react';
import { MediaImage } from '../../../../shared';
import { type HeroCardProp } from '../../Hero.types';
import { HeroDescription, HeroTitle } from '../../HeroBody';
import styles from './Card.module.scss';

/** A solid rounded card: a pill badge and the title, the media beside them. The description goes beside the media on request. */
const Card = ({
  badge,
  className,
  description,
  descriptionPlacement = 'content',
  headingLevel,
  media,
  title,
}: HeroCardProp): ReactElement => {
  const isAside = descriptionPlacement === 'aside';

  return (
    <section
      className={classNames(
        styles['hero-card'],
        isAside && styles['hero-card--description-aside'],
        className,
      )}
    >
      <div className={styles['hero-card__card']}>
        <div className={styles['hero-card__content']}>
          {badge && <Badge status="neutral">{badge}</Badge>}
          <HeroTitle headingLevel={headingLevel} title={title} />
          {!isAside && description && <HeroDescription description={description} />}
        </div>

        {(media || (isAside && description)) && (
          <div className={styles['hero-card__visual']}>
            {media && <MediaImage loading="eager" {...media} />}
            {isAside && description && <HeroDescription description={description} />}
          </div>
        )}
      </div>
    </section>
  );
};

export { Card };
