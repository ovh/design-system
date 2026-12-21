import { ICON_NAME, Icon } from '../../../icon/src';
import { Link } from '../../src';

export default {
  component: Link,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Link href="https://www.ovhcloud.com">
    Default Link
  </Link>
);

export const Disabled = () => (
  <Link
    disabled
    href="https://www.ovhcloud.com">
    Disabled
  </Link>
);

export const FileDownload = () => (
  <div style={{ display: 'grid', gap: '8px', gridTemplateColumns: '1fr' }}>
    <Link
      aria-label="Download WCAG20 Guidelines (PDF, 481 KB)"
      href="https://www.w3.org/TR/2024/REC-WCAG21-20241212.pdf">
      <Icon name={ ICON_NAME.download } />
    </Link>

    <Link href="https://www.w3.org/TR/2024/REC-WCAG21-20241212.pdf">
      <Icon name={ ICON_NAME.download } />

      <span>Download WCAG20 Guidelines (PDF, 481 KB)</span>
    </Link>
  </div>
);

export const IconOnly = () => (
  <Link
    aria-label="Go to homepage"
    href="https://www.ovhcloud.com">
    <Icon name={ ICON_NAME.home } />
  </Link>
);

export const NewTab = () => (
  <Link
    aria-label="Visit Example (opens in a new tab)"
    href="https://www.ovhcloud.com"
    target="_blank">
    <Icon name={ ICON_NAME.externalLink } />
  </Link>
);
