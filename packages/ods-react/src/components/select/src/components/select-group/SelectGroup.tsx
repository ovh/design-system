import { Select } from '@ark-ui/react/select';
import classNames from 'classnames';
import { type FC, type JSX } from 'react';
import { type SelectCustomGroupRendererArg, type SelectGroupItem } from '../../contexts/useSelect';
import { SelectOption, type SelectOptionProp } from '../select-option/SelectOption';
import style from './selectGroup.module.scss';

interface SelectGroupProp {
  customGroupRenderer?: (arg: SelectCustomGroupRendererArg) => JSX.Element,
  customOptionRenderer?: SelectOptionProp['customOptionRenderer'],
  item: SelectGroupItem,
}

const SelectGroup: FC<SelectGroupProp> = ({
  customGroupRenderer,
  customOptionRenderer,
  item,
}): JSX.Element => {
  return (
    <Select.ItemGroup aria-disabled={ item.disabled || undefined }>
      <Select.ItemGroupLabel className={ classNames(
        style['select-group'],
        { [style[ 'select-group--disabled']]: item.disabled },
      )}>
        {
          customGroupRenderer
            ? customGroupRenderer({
              customData: item.customRendererData,
              label: item.label,
            })
            : item.label
        }
      </Select.ItemGroupLabel>

      {
        // Zag reads the item state from props.item, not from the collection (see Select.tsx).
        item.options.map((option) => (
          <SelectOption
            className={ style['select-group__option'] }
            customOptionRenderer={ customOptionRenderer }
            item={ item.disabled ? { ...option, disabled: true } : option }
            key={ option.value } />
        ))
      }
    </Select.ItemGroup>
  );
};

SelectGroup.displayName = 'SelectGroup';

export {
  SelectGroup,
  type SelectGroupProp,
};
