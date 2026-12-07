import { Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement } from 'react';
import { type FaqBaseProp } from '../../Faq.types';
import { FaqItems } from '../../FaqItems';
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

      <FaqItems headingLevel={headingLevel} items={items} onToggle={onToggle} underTitle={!!title} />
    </section>
  );
};

export { Plain, type PlainProp };
