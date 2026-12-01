import { type ReactElement } from 'react';
import { type FaqItem, type FaqProp } from './Faq.types';
import { Framed } from './variants/framed/Framed';
import { Plain } from './variants/plain/Plain';

const Faq = (props: FaqProp): ReactElement =>
  props.variant === 'framed' ? <Framed {...props} /> : <Plain {...props} />;

export { Faq, type FaqItem, type FaqProp };
