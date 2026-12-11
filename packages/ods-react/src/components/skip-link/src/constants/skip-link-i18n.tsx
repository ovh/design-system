import { LOCALE } from '../../../../utils/locales';

enum SKIP_LINK_I18N {
  navigation = 'skip-link.navigation',
}

const TRANSLATION = {
  [SKIP_LINK_I18N.navigation]: {
    [LOCALE.de]: 'Schnellzugriff',
    [LOCALE.en]: 'Quick access',
    [LOCALE.es]: 'Acceso rápido',
    [LOCALE.fr]: 'Accès rapide',
    [LOCALE.it]: 'Accesso rapido',
    [LOCALE.nl]: 'Snelle toegang',
    [LOCALE.pl]: 'Szybki dostęp',
    [LOCALE.pt]: 'Acesso rápido',
  },
};

export {
  SKIP_LINK_I18N,
  TRANSLATION,
};
