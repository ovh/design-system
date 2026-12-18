import { ICON_NAME, Icon, Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement, type ReactNode } from 'react';
import { type HeroBaseProp } from './Hero.types';
import { type WebsiteAction } from '../../constants/action';
import { ActionLink } from '../../shared';
import styles from './HeroBody.module.scss';

// The title, the eyebrow, the description, the features and the actions of a hero, shared by the variants.

type HeroTitleProp = Pick<HeroBaseProp, 'headingLevel' | 'title'>;

/** The title, the display size from the desktop breakpoint up, the heading-1 preset below it. */
const HeroTitle = ({ headingLevel = 1, title }: HeroTitleProp): ReactElement => (
  <Text as={headingLevel === 2 ? 'h2' : 'h1'} className={styles['hero__title']} preset="heading-1">
    {title}
  </Text>
);

/** A short line above the title. It is a paragraph, never a heading, so that the title stays the only one. */
const HeroEyebrow = ({ eyebrow }: { eyebrow: ReactNode }): ReactElement => (
  <Text as="p" className={styles['hero__eyebrow']} preset="paragraph">
    {eyebrow}
  </Text>
);

/** The breadcrumb slot: what it holds takes the on-brand colours of the band. */
const HeroBreadcrumb = ({ breadcrumb }: { breadcrumb: ReactNode }): ReactElement => (
  <div className={styles['hero__breadcrumb']}>
    {breadcrumb}
  </div>
);

/** The description slot: a text, or a RichText, that takes the on-brand colours of the surface. */
const HeroDescription = ({ description }: { description: ReactNode }): ReactElement => (
  <Text as="div" className={styles['hero__description']} preset="paragraph">
    {description}
  </Text>
);

/** A checklist of features, each with the check icon. Renders nothing without features. */
const HeroFeatures = ({ features }: { features?: string[] }): ReactElement | null => {
  if (!features || features.length === 0) {
    return null;
  }

  return (
    <ul className={styles['hero__features']}>
      {features.map((feature, index) => (
        <li key={index}>
          <Icon aria-hidden="true" name={ICON_NAME.circleCheck} />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
};

type HeroActionsProp = {
  primaryAction?: WebsiteAction,
  secondaryAction?: WebsiteAction,
};

/** The calls to action as links: the primary one is the filled look, the secondary one the outlined look. */
const HeroActions = ({ primaryAction, secondaryAction }: HeroActionsProp): ReactElement | null => {
  if (!primaryAction && !secondaryAction) {
    return null;
  }

  return (
    <div className={styles['hero__actions']}>
      {primaryAction && (
        <ActionLink
          {...primaryAction}
          className={classNames(styles['hero__action--primary'], primaryAction.className)}
          emphasis="high"
        />
      )}
      {secondaryAction && (
        <ActionLink
          {...secondaryAction}
          className={classNames(styles['hero__action--secondary'], secondaryAction.className)}
          emphasis="medium"
        />
      )}
    </div>
  );
};

export { HeroActions, HeroBreadcrumb, HeroDescription, HeroEyebrow, HeroFeatures, HeroTitle };
