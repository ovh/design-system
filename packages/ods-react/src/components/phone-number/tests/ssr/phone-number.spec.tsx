/**
 * @jest-environment jsdom
 */
import { fireEvent } from '@testing-library/react';
import { type JSX, act } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { PhoneNumber, PhoneNumberControl, PhoneNumberCountryList } from '../../src';

function App(): JSX.Element {
  return (
    <PhoneNumber>
      <PhoneNumberCountryList />
      <PhoneNumberControl />
    </PhoneNumber>
  );
}

function setLanguages(languages: string[]): void {
  Object.defineProperty(window.navigator, 'languages', { configurable: true, value: languages });
}

describe('PhoneNumber server rendering', () => {
  afterEach(() => {
    setLanguages(['en-US', 'en']);
  });

  it('should render the same markup whatever the languages of the server', () => {
    setLanguages(['de-DE']);
    const german = renderToString(<App />);
    setLanguages(['en-US']);
    const american = renderToString(<App />);

    expect(german).toBe(american);
  });

  it('should hydrate without a mismatch, then show the country of the browser language', async() => {
    setLanguages(['fr-FR']);
    const container = document.createElement('div');
    container.innerHTML = renderToString(<App />);
    document.body.appendChild(container);
    setLanguages(['de-DE']);
    const onRecoverableError = jest.fn();

    await act(async() => {
      hydrateRoot(container, <App />, { onRecoverableError });
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.querySelector('input')?.getAttribute('placeholder')).toBe('01512 3456789');
    container.remove();
  });

  it('should render the first of its countries on the server', () => {
    const html = renderToString(<PhoneNumber countries={ ['de', 'gb'] }><PhoneNumberCountryList /><PhoneNumberControl /></PhoneNumber>);

    expect(html).toMatch(/<option[^>]*value="de"[^>]*selected/);
  });

  // happy-dom, for one, returns a new languages array at each read.
  it('should render when the languages are a new array at each read', async() => {
    Object.defineProperty(window.navigator, 'languages', { configurable: true, get: () => ['de-DE'] });
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async() => root.render(<App />));

    expect(container.querySelector('input')?.getAttribute('placeholder')).toBe('01512 3456789');
    await act(async() => root.unmount());
    container.remove();
  });

  it('should keep the country of its prop when the user selects another one', async() => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async() => root.render(<PhoneNumber country="fr"><PhoneNumberCountryList /><PhoneNumberControl /></PhoneNumber>));
    await act(async() => {
      fireEvent.change(container.querySelector('select')!, { target: { value: 'de' } });
    });

    expect(container.querySelector('input')?.getAttribute('placeholder')).toBe('06 12 34 56 78');
    await act(async() => root.unmount());
    container.remove();
  });

  it('should keep the country the user selects without a country prop', async() => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async() => root.render(<App />));
    await act(async() => {
      fireEvent.change(container.querySelector('select')!, { target: { value: 'de' } });
    });

    expect(container.querySelector('input')?.getAttribute('placeholder')).toBe('01512 3456789');
    await act(async() => root.unmount());
    container.remove();
  });

  it('should follow a new country prop', async() => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async() => root.render(<PhoneNumber country="fr"><PhoneNumberControl /></PhoneNumber>));
    await act(async() => root.render(<PhoneNumber country="de"><PhoneNumberControl /></PhoneNumber>));

    expect(container.querySelector('input')?.getAttribute('placeholder')).toBe('01512 3456789');
    await act(async() => root.unmount());
    container.remove();
  });
});
