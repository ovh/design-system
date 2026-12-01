import { type ReactElement } from 'react';
import { type WebsiteMedia } from '../constants/action';

/** An image, lazy and async by default. Every attribute of the media is forwarded, so `loading` can be overridden. */
const MediaImage = ({ alt, ...props }: WebsiteMedia): ReactElement => (
  <img decoding="async" loading="lazy" {...props} alt={alt} />
);

export { MediaImage };
