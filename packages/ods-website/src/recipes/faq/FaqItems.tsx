import { Icon, Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement } from 'react';
import { type FaqItem } from './Faq.types';
import styles from './FaqItems.module.scss';

type FaqItemsProp = {
  headingLevel: 2 | 3,
  items: FaqItem[],
  onToggle?: (id: string, open: boolean) => void,
};

/** The questions of a FAQ: native details and summary rows, shared by every variant. */
const FaqItems = ({ headingLevel, items, onToggle }: FaqItemsProp): ReactElement => {
  const questionTag = headingLevel === 3 ? 'h4' : 'h3';

  return (
    <div className={styles['faq-items']}>
      {items.map(({ answer, attributes, id, open, question }) => (
        <details
          key={id}
          {...attributes}
          className={classNames(styles['faq-items__item'], attributes?.className)}
          onToggle={(event) => {
            attributes?.onToggle?.(event);
            onToggle?.(id, event.currentTarget.open);
          }}
          open={open || undefined}
        >
          <summary className={styles['faq-items__summary']}>
            <Text as={questionTag} className={styles['faq-items__question']} preset="heading-6">
              {question}
            </Text>
            <span aria-hidden="true" className={styles['faq-items__icon']}>
              <Icon name="chevron-down" />
            </span>
          </summary>
          <Text as="div" className={styles['faq-items__answer']} preset="paragraph">
            {answer}
          </Text>
        </details>
      ))}
    </div>
  );
};

export { FaqItems, type FaqItemsProp };
