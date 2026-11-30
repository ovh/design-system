/**
 * @jest-environment jsdom
 */
import { type JSX, act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { Timepicker, TimepickerControl, TimepickerTimezoneList } from '../../src';

function App(): JSX.Element {
  return (
    <Timepicker>
      <TimepickerControl />
      <TimepickerTimezoneList />
    </Timepicker>
  );
}

function selectedTimezone(html: string): string | undefined {
  return html.match(/<option[^>]*value="([^"]*)"[^>]*selected/)?.[1];
}

describe('Timepicker server rendering', () => {
  let offset: jest.SpyInstance;

  beforeEach(() => {
    offset = jest.spyOn(Date.prototype, 'getTimezoneOffset');
  });

  afterEach(() => {
    offset.mockRestore();
  });

  it('should render the same markup whatever the time zone of the server', () => {
    offset.mockReturnValue(-60);
    const paris = renderToString(<App />);
    offset.mockReturnValue(300);
    const newYork = renderToString(<App />);

    expect(selectedTimezone(paris)).toBe(selectedTimezone(newYork));
  });

  it('should hydrate without a mismatch, then select the time zone of the browser', async() => {
    offset.mockReturnValue(-60);
    const container = document.createElement('div');
    container.innerHTML = renderToString(<App />);
    document.body.appendChild(container);
    offset.mockReturnValue(-180);
    const onRecoverableError = jest.fn();

    await act(async() => {
      hydrateRoot(container, <App />, { onRecoverableError });
    });

    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(container.querySelector('[data-ods="select-control"]')?.textContent).toBe('UTC+3');
    container.remove();
  });
});
