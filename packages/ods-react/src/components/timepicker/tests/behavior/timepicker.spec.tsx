/**
 * @jest-environment jsdom
 */
import { act, fireEvent, render } from '@testing-library/react';
import { TIMEZONE, Timepicker, TimepickerControl, TimepickerTimezoneList } from '../../src';

function selectedTimezone(container: HTMLElement): string | null | undefined {
  return container.querySelector('[data-ods="select-control"]')?.textContent;
}

async function pickTimezone(container: HTMLElement, timezone: string): Promise<void> {
  await act(async() => {
    fireEvent.change(container.querySelector('select')!, { target: { value: timezone } });
  });
}

describe('Timepicker time zone', () => {
  it('should start on the time zone of its prop, then apply the one the user picks, and notify it', async() => {
    const onTimezoneChange = jest.fn();
    const { container } = render(
      <Timepicker onTimezoneChange={ onTimezoneChange } timezone={ TIMEZONE.UTC5 }>
        <TimepickerControl />
        <TimepickerTimezoneList />
      </Timepicker>,
    );

    expect(selectedTimezone(container)).toBe('UTC+5');

    await pickTimezone(container, TIMEZONE.UTC3);

    expect(onTimezoneChange).toHaveBeenCalledWith({ value: 'UTC+3' });
    expect(selectedTimezone(container)).toBe('UTC+3');
  });

  it('should follow a new time zone prop after the user picked one', async() => {
    const { container, rerender } = render(
      <Timepicker timezone={ TIMEZONE.UTC5 }><TimepickerControl /><TimepickerTimezoneList /></Timepicker>,
    );

    await pickTimezone(container, TIMEZONE.UTC3);
    rerender(<Timepicker timezone={ TIMEZONE.UTC7 }><TimepickerControl /><TimepickerTimezoneList /></Timepicker>);

    expect(selectedTimezone(container)).toBe('UTC+7');
  });

  it('should keep the time zone the user picks without a time zone prop', async() => {
    const { container } = render(<Timepicker><TimepickerControl /><TimepickerTimezoneList /></Timepicker>);

    await pickTimezone(container, TIMEZONE.UTC3);

    expect(selectedTimezone(container)).toBe('UTC+3');
  });
});
