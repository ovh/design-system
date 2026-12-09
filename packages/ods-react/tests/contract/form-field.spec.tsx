/**
 * @jest-environment jsdom
 */
import { act, render } from '@testing-library/react';
import { type ReactElement } from 'react';
import * as ods from '../../src/components';

/* What a field promises inside a FormField: its label names it, its helper and its error describe
   it, and it reads as invalid when the FormField is. */

const items = [{ label: 'Apple', value: 'apple' }, { label: 'Banana', value: 'banana' }];
const treeItems = [{ id: 'apple', name: 'Apple' }, { id: 'banana', name: 'Banana' }];

const FIELDS: [string, ReactElement][] = [
  ['Checkbox', <ods.Checkbox key="field"><ods.CheckboxControl /><ods.CheckboxLabel>Checkbox</ods.CheckboxLabel></ods.Checkbox>],
  ['Combobox', <ods.Combobox items={ items } key="field"><ods.ComboboxControl /><ods.ComboboxContent /></ods.Combobox>],
  ['Datepicker', <ods.Datepicker key="field"><ods.DatepickerControl /><ods.DatepickerContent /></ods.Datepicker>],
  ['FileUpload', <ods.FileUpload key="field" />],
  ['Input', <ods.Input key="field" />],
  ['Password', <ods.Password key="field" />],
  ['PhoneNumber', <ods.PhoneNumber key="field"><ods.PhoneNumberControl /></ods.PhoneNumber>],
  ['Quantity', <ods.Quantity key="field"><ods.QuantityControl><ods.QuantityInput /></ods.QuantityControl></ods.Quantity>],
  ['QueryFilter', <ods.QueryFilter filterOption={ {} } filterProperty={{ label: 'Property', options: [] }} key="field"><ods.QueryFilterControl /><ods.QueryFilterContent /></ods.QueryFilter>],
  ['RadioGroup', <ods.RadioGroup key="field"><ods.Radio value="apple"><ods.RadioControl /><ods.RadioLabel>Apple</ods.RadioLabel></ods.Radio></ods.RadioGroup>],
  ['Range', <ods.Range key="field" />],
  ['Select', <ods.Select items={ items } key="field"><ods.SelectControl /><ods.SelectContent /></ods.Select>],
  ['Textarea', <ods.Textarea key="field" />],
  ['Timepicker', <ods.Timepicker key="field"><ods.TimepickerControl /></ods.Timepicker>],
  ['Toggle', <ods.Toggle key="field"><ods.ToggleControl /></ods.Toggle>],
  ['TreeView', <ods.TreeView items={ treeItems } key="field"><ods.TreeViewNodes>{ treeItems.map((item) => <ods.TreeViewNode item={ item } key={ item.id } />) }</ods.TreeViewNodes></ods.TreeView>],
];

function ids(element: Element, attribute: string): string[] {
  return (element.getAttribute(attribute) || '').split(' ').filter(Boolean);
}

async function renderInFormField(field: ReactElement, invalid: boolean): Promise<{ container: HTMLElement, error: Element | null, helper: Element, label: HTMLLabelElement }> {
  const { container } = render(
    <ods.FormField invalid={ invalid }>
      <ods.FormFieldLabel>Label</ods.FormFieldLabel>
      { field }
      <ods.FormFieldHelper>Helper</ods.FormFieldHelper>
      <ods.FormFieldError>Error</ods.FormFieldError>
    </ods.FormField>,
  );
  await act(async() => {});

  return {
    container,
    error: container.querySelector('[data-ods="form-field-error"]'),
    helper: container.querySelector('[data-ods="form-field-helper"]')!,
    label: container.querySelector('[data-ods="form-field-label"]') as HTMLLabelElement,
  };
}

// The elements a field may name and describe: its input, or the widget standing for it. A native
// select or input kept for the form only is hidden from assistive technologies.
function controls(container: HTMLElement): Element[] {
  return [...container.querySelectorAll('input:not([type="hidden"]), select, textarea, [role="combobox"], [role="radiogroup"], [role="slider"], [role="tree"], [data-part="trigger"][data-scope="file-upload"]')]
    .filter((element) => element.getAttribute('aria-hidden') !== 'true');
}

describe('FormField contract', () => {
  describe.each(FIELDS)('%s', (_, field) => {
    it('should be named by the label', async() => {
      const { container, label } = await renderInFormField(field, false);
      const target = label.htmlFor ? document.getElementById(label.htmlFor) : null;
      // A label targeting an element hidden from assistive technologies names nothing they reach.
      const named = controls(container).filter((element) => (label.htmlFor && element.id === label.htmlFor) || ids(element, 'aria-labelledby').includes(label.id));

      expect(named.length).toBeGreaterThan(0);
      if (label.htmlFor) {
        expect(target).not.toBeNull();
      }
    });

    it('should be described by the helper, and by the error once invalid', async() => {
      const { container, error, helper } = await renderInFormField(field, true);
      const described = controls(container).filter((element) => ids(element, 'aria-describedby').includes(helper.id));

      expect(described.length).toBeGreaterThan(0);
      described.forEach((element) => {
        expect(ids(element, 'aria-describedby')).toContain(error!.id);
      });
    });

    it('should read as invalid once the FormField is', async() => {
      const { container } = await renderInFormField(field, true);

      expect(controls(container).some((element) => element.getAttribute('aria-invalid') === 'true')).toBe(true);
    });
  });
});
