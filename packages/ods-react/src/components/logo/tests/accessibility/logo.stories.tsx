import { LOGO_VARIANT, Logo } from '../../src';

export default {
  component: Logo,
  title: 'Tests accessibility',
};

export const Default = () => (
  <Logo />
);

export const Link = () => (
  <a
    aria-label="Return to the OVHcloud home page"
    href="https://www.ovhcloud.com">
    <Logo />
  </a>
);

export const LinkEmblem = () => (
  <a
    aria-label="Return to the OVHcloud home page"
    href="https://www.ovhcloud.com">
    <Logo variant={ LOGO_VARIANT.emblem } />
  </a>
);
