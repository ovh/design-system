import classNames from 'classnames';
import { type ReactElement } from 'react';
import styles from './RichText.module.scss';

type RichTextProp = {
  as?: 'div' | 'span',
  className?: string,
  html: string,
};

const RichText = ({ as: Element = 'div', className, html }: RichTextProp): ReactElement => (
  <Element
    className={classNames(styles['rich-text'], className)}
    dangerouslySetInnerHTML={{ __html: html }}
    data-website="rich-text"
  />
);

export { RichText, type RichTextProp };
