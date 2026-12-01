import classNames from 'classnames';
import { type ReactElement } from 'react';
import { MediaImage } from '../../../../shared';
import { type TextMediaStackedProp } from '../../TextMedia.types';
import { TextMediaBody } from '../../TextMediaBody';
import styles from './Stacked.module.scss';

/** A text block, then the full-width media below it, or above it when mediaPosition is top. */
const Stacked = ({
  className,
  description,
  headingLevel,
  media,
  mediaPosition = 'bottom',
  mediaRatio = 'natural',
  title,
}: TextMediaStackedProp): ReactElement => {
  const text = (
    <div className={styles['text-media-stacked__text']}>
      <TextMediaBody description={description} headingLevel={headingLevel} title={title} />
    </div>
  );
  const figure = (
    <div className={styles['text-media-stacked__media']}>
      <MediaImage {...media} />
    </div>
  );

  return (
    <section
      className={classNames(
        styles['text-media-stacked'],
        mediaRatio === '16/9' && styles['text-media-stacked--ratio-16-9'],
        className,
      )}
    >
      {mediaPosition === 'top' ? (
        <>
          {figure}
          {text}
        </>
      ) : (
        <>
          {text}
          {figure}
        </>
      )}
    </section>
  );
};

export { Stacked };
