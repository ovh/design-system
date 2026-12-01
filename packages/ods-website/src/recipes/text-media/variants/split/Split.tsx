import classNames from 'classnames';
import { type ReactElement } from 'react';
import { MediaImage } from '../../../../shared';
import { type TextMediaSplitProp } from '../../TextMedia.types';
import { TextMediaBody } from '../../TextMediaBody';
import styles from './Split.module.scss';

/** Text and media side by side, the media on the end side unless mediaPosition is start. */
const Split = ({
  badges,
  className,
  description,
  headingLevel,
  media,
  mediaPosition = 'end',
  primaryAction,
  secondaryAction,
  surface = 'page',
  title,
}: TextMediaSplitProp): ReactElement => (
  <section
    className={classNames(
      styles['text-media'],
      mediaPosition === 'start' && styles['text-media--media-start'],
      surface === 'decorative' && styles['text-media--decorative'],
      className,
    )}
  >
    <div className={styles['text-media__text']}>
      <TextMediaBody
        badges={badges}
        description={description}
        headingLevel={headingLevel}
        primaryAction={primaryAction}
        secondaryAction={secondaryAction}
        title={title}
      />
    </div>

    <div className={styles['text-media__media']}>
      <MediaImage {...media} />
    </div>
  </section>
);

export { Split };
