/**
 * @jest-environment jsdom
 */
import { renderHook } from '@testing-library/react';
import { type JSX, act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { useI18n } from '../../src/hooks/useI18n';
import { type Locale } from '../../src/utils/locales';

const KEYS = {
  close: { de: 'Schließen', en: 'Close', es: 'Cerrar', fr: 'Fermer', it: 'Chiudi', nl: 'Sluiten', pl: 'Zamknij', pt: 'Fechar' } as Record<Locale, string>,
};

function setBrowserLanguage(language: string): void {
  Object.defineProperty(window.navigator, 'language', { configurable: true, value: language });
}

function translate(locale?: string, i18n?: Record<string, string>): string {
  return renderHook(() => useI18n(KEYS, locale, i18n)).result.current.translate('close');
}

describe('useI18n', () => {
  afterEach(() => {
    setBrowserLanguage('en-US');
  });

  it('should prefer an i18n override, then the locale, then the browser language', () => {
    setBrowserLanguage('de-DE');

    expect(translate('fr', { close: 'Quitter' })).toBe('Quitter');
    expect(translate('fr')).toBe('Fermer');
    expect(translate()).toBe('Schließen');
  });

  it('should read a regional locale as its language', () => {
    expect(translate('fr-CA')).toBe('Fermer');
    expect(translate('PT-br')).toBe('Fechar');
  });

  it('should fall back to the browser language for an unsupported or invalid locale', () => {
    setBrowserLanguage('it-IT');

    expect(translate('ja')).toBe('Chiudi');
    expect(translate('not a locale')).toBe('Chiudi');
    expect(translate('')).toBe('Chiudi');
  });

  it('should fall back to English for an unsupported browser language', () => {
    setBrowserLanguage('ja-JP');

    expect(translate()).toBe('Close');
  });

  it('should render English on the server and hydrate without a mismatch', async() => {
    function Label(): JSX.Element {
      return <span>{ useI18n(KEYS).translate('close') }</span>;
    }
    const container = document.createElement('div');
    container.innerHTML = renderToString(<Label />);
    setBrowserLanguage('fr-FR');
    const onRecoverableError = jest.fn();

    expect(container.textContent).toBe('Close');

    await act(async() => {
      hydrateRoot(container, <Label />, { onRecoverableError });
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.textContent).toBe('Fermer');
  });
});
