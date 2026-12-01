import { Icon, Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement } from 'react';
import { type FaqBaseProp } from '../../Faq.types';
import styles from './Plain.module.scss';

type PlainProp = FaqBaseProp & { align?: 'center' | 'start' };

const Plain = ({
  align = 'center',
  className,
  headingLevel = 2,
  items,
  onToggle,
  title,
}: PlainProp): ReactElement => {
  const titleTag = headingLevel === 3 ? 'h3' : 'h2';
  const questionTag = headingLevel === 3 ? 'h4' : 'h3';

  return (
    <section className={classNames(styles.plain, className)}>
      {title && (
        <Text
          as={titleTag}
          className={classNames(styles.plain__title, styles[`plain__title--${align}`])}
          preset="heading-3"
        >
          {title}
        </Text>
      )}

      <div className={styles.plain__list}>
        {items.map(({ answer, attributes, id, open, question }) => (
          <details
            key={id}
            {...attributes}
            className={classNames(styles.plain__item, attributes?.className)}
            onToggle={(event) => {
              attributes?.onToggle?.(event);
              onToggle?.(id, event.currentTarget.open);
            }}
            open={open || undefined}
          >
            <summary className={styles.plain__summary}>
              <div className={styles.plain__question}>
                <Text as={questionTag} preset="heading-6">
                  {question}
                </Text>
              </div>
              <span aria-hidden="true" className={styles.plain__icon}>
                <Icon name="chevron-down" />
              </span>
            </summary>
            <Text as="div" className={styles.plain__answer} preset="paragraph">
              {answer}
            </Text>
          </details>
        ))}
      </div>
    </section>
  );
};

export { Plain, type PlainProp };
