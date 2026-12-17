import classNames from 'classnames';
import { type ReactElement } from 'react';
import { MediaImage } from '../../../../shared';
import { type HeroSplitProp } from '../../Hero.types';
import { HeroActions, HeroBreadcrumb, HeroDescription, HeroEyebrow, HeroFeatures, HeroTitle } from '../../HeroBody';
import styles from './Split.module.scss';

/** A brand band: the text on the start side, the media beside it. The media comes first on mobile. */
const Split = ({
  breadcrumb,
  className,
  description,
  eyebrow,
  features,
  headingLevel,
  media,
  primaryAction,
  secondaryAction,
  title,
}: HeroSplitProp): ReactElement => (
  <section className={classNames(styles.hero, className)}>
    <div className={styles['hero__content']}>
      {breadcrumb && <HeroBreadcrumb breadcrumb={breadcrumb} />}
      {eyebrow && <HeroEyebrow eyebrow={eyebrow} />}
      <HeroTitle headingLevel={headingLevel} title={title} />
      {description && <HeroDescription description={description} />}
      <HeroFeatures features={features} />
      <HeroActions primaryAction={primaryAction} secondaryAction={secondaryAction} />
    </div>

    {media && (
      <div className={styles['hero__media']}>
        <MediaImage loading="eager" {...media} />
      </div>
    )}
  </section>
);

export { Split };
