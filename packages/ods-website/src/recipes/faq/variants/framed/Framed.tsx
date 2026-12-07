import { Text } from '@ovhcloud/ods-react';
import classNames from 'classnames';
import { type ReactElement, type ReactNode } from 'react';
import { type FaqBaseProp } from '../../Faq.types';
import { FaqItems } from '../../FaqItems';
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

  return (
    <section className={classNames(styles.framed, className)}>
      {title && (
        <Text as={titleTag} className={styles.framed__title} preset="heading-2">
          {title}
        </Text>
      )}

      <div className={styles.framed__layout}>
        <div className={styles.framed__main}>
          <FaqItems headingLevel={headingLevel} items={items} onToggle={onToggle} underTitle={!!title} />
        </div>

        {aside && <aside className={styles.framed__aside}>{aside}</aside>}
      </div>
    </section>
  );
};

export { Framed, type FramedProp };
