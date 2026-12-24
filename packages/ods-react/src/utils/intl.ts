interface IntlConstructor {
  supportedLocalesOf: (locale: string) => string[],
}

// Intl throws on a locale it cannot parse, such as fr_FR.
function isSupportedLocale(intlConstructor: IntlConstructor, locale?: string): locale is string {
  if (!locale) {
    return false;
  }

  try {
    return intlConstructor.supportedLocalesOf(locale).length > 0;
  } catch {
    return false;
  }
}

export {
  isSupportedLocale,
};
