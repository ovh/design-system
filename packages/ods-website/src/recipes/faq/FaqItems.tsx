import { Icon, Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement, useRef } from 'react';
import { type FaqItem } from './Faq.types';
import styles from './FaqItems.module.scss';

type FaqItemsProp = {
  headingLevel: 2 | 3,
  items: FaqItem[],
  onToggle?: (id: string, open: boolean) => void,
};

type FaqRowProp = FaqItem & Pick<FaqItemsProp, 'onToggle'> & { questionTag: 'h3' | 'h4' };

/** One question: a details element with its summary and its answer. */
const FaqRow = ({ answer, className, id, onToggle, open, question, questionTag, ...attributes }: FaqRowProp): ReactElement => {
  // A browser fires toggle when an item rendered open is inserted. That event is not a visitor's action: the first
  // toggle that still shows the initial state is not reported, and every later one is.
  const initiallyOpen = useRef(open === true);
  const awaitingInitialToggle = useRef(open === true);

  return (
    <details
      {...attributes}
      className={classNames(styles['faq-items__item'], className)}
      onToggle={(event) => {
        const isOpen = event.currentTarget.open;
        const isInitialToggle = awaitingInitialToggle.current && isOpen === initiallyOpen.current;
        awaitingInitialToggle.current = false;
        if (!isInitialToggle) {
          onToggle?.(id, isOpen);
        }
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
  );
};

/** The questions of a FAQ: native details and summary rows, shared by every variant. */
const FaqItems = ({ headingLevel, items, onToggle }: FaqItemsProp): ReactElement => {
  const questionTag = headingLevel === 3 ? 'h4' : 'h3';

  return (
    <div className={styles['faq-items']}>
      {items.map((item) => (
        <FaqRow key={item.id} {...item} onToggle={onToggle} questionTag={questionTag} />
      ))}
    </div>
  );
};

export { FaqItems, type FaqItemsProp };
