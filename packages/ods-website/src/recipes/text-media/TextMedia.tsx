import { type ReactElement } from 'react';
import { type TextMediaProp } from './TextMedia.types';
import { Split } from './variants/split/Split';
import { Stacked } from './variants/stacked/Stacked';

const TextMedia = (props: TextMediaProp): ReactElement =>
  props.variant === 'stacked' ? <Stacked {...props} /> : <Split {...props} />;

export { TextMedia, type TextMediaProp };
