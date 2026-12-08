import classNames from 'classnames';
import { type ComponentPropsWithRef, type FC, type JSX, forwardRef } from 'react';
import { useI18n } from '../../../../../hooks/useI18n';
import { type Locale } from '../../../../../utils/locales';
import { SKIP_LINK_I18N, TRANSLATION } from '../../constants/skip-link-i18n';
import style from './skipLink.module.scss';

interface SkipLinkProp extends ComponentPropsWithRef<'nav'> {
  /**
   * Internal translations override.
   */
  i18n?: Partial<Record<SKIP_LINK_I18N, string>>,
  /**
   * The locale used for the translation of the internal elements.
   */
  locale?: Locale,
}

const SkipLink: FC<SkipLinkProp> = forwardRef(({
  children,
  className,
  i18n,
  locale,
  ...props
}, ref): JSX.Element => {
  const { translate } = useI18n(TRANSLATION, locale, i18n);

  return (
    <nav
      // An aria-labelledby would win anyway: the default aria-label is not left unused next to it.
      aria-label={ props['aria-labelledby'] ? undefined : translate(SKIP_LINK_I18N.navigation) }
      className={ classNames(style['skip-link'], className) }
      data-ods="skip-link"
      ref={ ref }
      { ...props }>
      <ul className={ style['skip-link__list'] }>
        { children }
      </ul>
    </nav>
  );
});

SkipLink.displayName = 'SkipLink';

export {
  SkipLink,
  type SkipLinkProp,
};
