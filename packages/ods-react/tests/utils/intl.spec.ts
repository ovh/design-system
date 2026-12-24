import { isSupportedLocale } from '../../src/utils/intl';

describe('utils intl', () => {
  describe('isSupportedLocale', () => {
    it('should accept a locale Intl supports, a regional one included', () => {
      expect(isSupportedLocale(Intl.DateTimeFormat, 'fr')).toBe(true);
      expect(isSupportedLocale(Intl.DateTimeFormat, 'fr-CA')).toBe(true);
      expect(isSupportedLocale(Intl.DisplayNames, 'fr-CA')).toBe(true);
    });

    it.each([undefined, '', 'not a locale', 'fr_FR', 'xx'])('should reject %p', (locale) => {
      expect(isSupportedLocale(Intl.DateTimeFormat, locale)).toBe(false);
      expect(isSupportedLocale(Intl.DisplayNames, locale)).toBe(false);
    });
  });
});
