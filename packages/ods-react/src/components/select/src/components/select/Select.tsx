import { Select as VendorSelect, createListCollection } from '@ark-ui/react/select';
import classNames from 'classnames';
import { type FC, type JSX, forwardRef, useMemo } from 'react';
import { useFormField } from '../../../../form-field/src';
import { type SelectGroupItem, type SelectOptionItem, SelectProvider, type SelectRootProp } from '../../contexts/useSelect';
import { isGroup } from '../../controller/select';
import style from './select.module.scss';

interface SelectProp extends SelectRootProp {}

const Select: FC<SelectProp> = forwardRef(({
  children,
  className,
  defaultOpen,
  defaultValue,
  disabled = false,
  id,
  invalid,
  items = [],
  multiple = false,
  name,
  onOpenChange,
  onValueChange,
  open,
  overlayConfig,
  positionerStyle,
  readOnly = false,
  required,
  value,
  ...props
}, ref): JSX.Element => {
  const fieldContext = useFormField();

  const collection = useMemo(() => {
    const options = items.reduce((res, item) => {
      if (isGroup(item)) {
        const group = item as SelectGroupItem;
        // The collection drives keyboard navigation and the hidden select; SelectGroup also disables the rendered item (aria-disabled, click).
        res = res.concat(group.disabled ? group.options.map((option) => ({ ...option, disabled: true })) : group.options);
      } else {
        res.push(item as SelectOptionItem);
      }
      return res;
    }, [] as SelectOptionItem[]);

    return createListCollection<SelectOptionItem>({ items: options });
  }, [items]);

  const defaultValues = useMemo(() => {
    if (defaultValue) {
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    }
  }, [defaultValue]);

  return (
    <SelectProvider
      invalid={ invalid }
      items={ items }
      multiple={ multiple }
      positionerStyle={ positionerStyle }
      readOnly={ readOnly }>
      <VendorSelect.Root
        className={ classNames(style['select'], className) }
        collection={ collection }
        data-ods="select"
        defaultOpen={ defaultOpen }
        defaultValue={ defaultValues }
        disabled={ disabled }
        id={ id || fieldContext?.id }
        invalid={ invalid || fieldContext?.invalid }
        loopFocus={ true }
        multiple={ !!multiple }
        name={ name }
        onOpenChange={ onOpenChange }
        onValueChange={ onValueChange }
        open={ open }
        positioning={{
          flip: overlayConfig?.flip,
          gutter: -1,
          sameWidth: overlayConfig?.sameWidth ?? true,
        }}
        readOnly={ readOnly }
        ref={ ref }
        required={ required }
        value={ value }
        { ...props }>
        { children }
      </VendorSelect.Root>
    </SelectProvider>
  );
});

Select.displayName = 'Select';

export {
  Select,
  type SelectProp,
};
