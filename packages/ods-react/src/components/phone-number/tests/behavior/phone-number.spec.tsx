/**
 * @jest-environment jsdom
 */
import { act, render } from '@testing-library/react';
import { PhoneNumber, PhoneNumberControl, PhoneNumberCountryList } from '../../src';

function countryLabel(container: HTMLElement, isoCode: string): string | null | undefined {
  return container.querySelector(`option[value="${isoCode}"]`)?.textContent;
}

describe('PhoneNumber country list', () => {
  it('should name the countries in the language of the locale, a regional one included', async() => {
    const { container } = render(<PhoneNumber locale="fr-CA"><PhoneNumberCountryList /><PhoneNumberControl /></PhoneNumber>);
    await act(async() => {});

    expect(countryLabel(container, 'de')).toBe('Allemagne');
  });

  it('should name the countries in the locale of the runtime without a locale', async() => {
    const { container } = render(<PhoneNumber><PhoneNumberCountryList /><PhoneNumberControl /></PhoneNumber>);
    await act(async() => {});

    expect(countryLabel(container, 'de')).toBe(new Intl.DisplayNames(undefined, { type: 'region' }).of('DE'));
  });

  // A malformed locale threw a RangeError from Intl.DisplayNames.
  it('should render with an invalid locale, naming the countries as without a locale', async() => {
    const { container: withoutLocale } = render(<PhoneNumber><PhoneNumberCountryList /><PhoneNumberControl /></PhoneNumber>);
    const { container } = render(<PhoneNumber locale="not a locale"><PhoneNumberCountryList /><PhoneNumberControl /></PhoneNumber>);
    await act(async() => {});

    expect(countryLabel(container, 'de')).toBe(countryLabel(withoutLocale, 'de'));
    expect(countryLabel(container, 'de')).toBeTruthy();
  });
});
