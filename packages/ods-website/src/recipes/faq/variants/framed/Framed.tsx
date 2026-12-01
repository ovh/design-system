import { Icon, Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement, type ReactNode } from 'react';
import { type FaqBaseProp } from '../../Faq.types';
import styles from './Framed.module.scss';

type FramedProp = FaqBaseProp & { aside?: ReactNode };

const Framed = ({
  aside,
  className,
  headingLevel = 2,
  items,
  onToggle,
  title,
}: FramedProp): ReactElement => {
  const titleTag = headingLevel === 3 ? 'h3' : 'h2';
  const questionTag = headingLevel === 3 ? 'h4' : 'h3';

  return (
    <section className={classNames(styles.framed, className)}>
      {title && (
        <Text as={titleTag} className={styles.framed__title} preset="heading-2">
          {title}
        </Text>
      )}

      <div className={styles.framed__layout}>
        <div className={styles.framed__main}>
          <div className={styles.framed__list}>
            {items.map(({ answer, attributes, id, open, question }) => (
              <details
                key={id}
                {...attributes}
                className={classNames(styles.framed__item, attributes?.className)}
                onToggle={(event) => {
                  attributes?.onToggle?.(event);
                  onToggle?.(id, event.currentTarget.open);
                }}
                open={open || undefined}
              >
                <summary className={styles.framed__summary}>
                  <div className={styles.framed__question}>
                    <Text as={questionTag} preset="heading-6">
                      {question}
                    </Text>
                  </div>
                  <span aria-hidden="true" className={styles.framed__icon}>
                    <Icon name="chevron-down" />
                  </span>
                </summary>
                <Text as="div" className={styles.framed__answer} preset="paragraph">
                  {answer}
                </Text>
              </details>
            ))}
          </div>
        </div>

        {aside && <aside className={styles.framed__aside}>{aside}</aside>}
      </div>
    </section>
  );
};

export { Framed, type FramedProp };
