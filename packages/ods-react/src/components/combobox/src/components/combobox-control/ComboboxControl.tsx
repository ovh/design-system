import classNames from 'classnames';
import { type ComponentPropsWithRef, type FC, type FocusEvent, type JSX, type KeyboardEvent, forwardRef, useState } from 'react';
import { elementParentHasAttribute } from '../../../../../utils/element';
import { useFormField } from '../../../../form-field/src';
import { ICON_NAME, Icon } from '../../../../icon/src';
import { Input } from '../../../../input/src';
import { POPOVER_POSITION } from '../../../../popover/src';
import { TAG_STATUS, Tag } from '../../../../tag/src';
import { type ComboboxOptionItem, useCombobox } from '../../contexts/useCombobox';
import { findItemByLabel, getOptionId, isAtInputStart, isSameLabel } from '../../controller/combobox';
import style from './comboboxControl.module.scss';

interface ComboboxControlProp extends ComponentPropsWithRef<'div'> {
  /**
   * Whether the clear button is displayed.
   */
  clearable?: boolean;
  /**
   * Whether the component is in loading state.
   */
  loading?: boolean;
  /**
   * The placeholder text to display in the input.
   */
  placeholder?: string;
}

const ComboboxControl: FC<ComboboxControlProp> = forwardRef(({
  className,
  clearable,
  id,
  loading,
  placeholder,
  ...props
}, ref): JSX.Element => {
  const {
    contentId,
    contentPosition,
    controlId,
    deselectItem,
    disabled,
    highlightedOptionValue,
    highlightNextOption,
    highlightPreviousOption,
    i18n,
    inputRef,
    inputValue,
    invalid,
    isOpen,
    items,
    locale,
    multiple,
    name,
    readOnly,
    required,
    selection,
    selectHighlightedItem,
    selectItem,
    setInputValue,
    setIsOpen,
    setSelection,
  } = useCombobox();
  const fieldContext = useFormField();
  const [focusedTagIndex, setFocusedTagIndex] = useState(-1);
  const [isFocused, setIsFocused] = useState(false);
  const isInteractive = !disabled && !readOnly;

  function focusNextTag(): void {
    if (!selection.length || focusedTagIndex < 0) {
      return;
    }

    if (focusedTagIndex >= selection.length - 1) {
      resetTagFocus();
    } else {
      setFocusedTagIndex((i) => Math.min(i + 1, selection.length - 1));
    }
  }

  function focusPreviousTag(): void {
    if (!selection.length) {
      return;
    }

    if (focusedTagIndex < 0) {
      setFocusedTagIndex(selection.length - 1);
    } else {
      setFocusedTagIndex((i) => Math.max(0, i - 1));
    }
  }

  function handleBlur(e: FocusEvent): void {
    if (e.relatedTarget?.id === contentId
      || (elementParentHasAttribute(e.relatedTarget as HTMLElement, 'data-ods', ['combobox-content', 'combobox-control']) &&
      elementParentHasAttribute(e.relatedTarget as HTMLElement, 'id', [contentId, controlId]))) {
      return;
    }

    if (!multiple) {
      setInputValue(getSelectionText());
    }

    resetTagFocus();
    setIsFocused(false);
    setIsOpen(false);
  }

  function handleInputKeyDown(e: KeyboardEvent<HTMLInputElement>): void {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        highlightNextOption();
        break;
      case 'ArrowLeft':
        if (isAtInputStart(inputRef.current)) {
          e.preventDefault();
          focusPreviousTag();
        }
        break;
      case 'ArrowRight':
        if (focusedTagIndex >= 0 && isAtInputStart(inputRef.current)) {
          e.preventDefault();
          focusNextTag();
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        highlightPreviousOption();
        break;
      case 'Backspace':
        if (selection.length && isAtInputStart(inputRef.current)) {
          removeTag(selection[focusedTagIndex >= 0 ? focusedTagIndex : selection.length - 1]);
        }
        break;
      case 'Enter':
        handleEnter(e);
        break;
      case 'Escape':
        e.preventDefault();
        resetTagFocus();
        setIsOpen(false);
        break;
      default:
        break;
    }
  }

  function handleEnter(e: KeyboardEvent<HTMLInputElement>): void {
    const typedItem = inputValue.trim() ? findItemByLabel(items, inputValue) : undefined;

    if (selection.length && focusedTagIndex >= 0) {
      e.preventDefault();
      removeTag(selection[focusedTagIndex]);
    } else if (highlightedOptionValue) {
      e.preventDefault();
      selectHighlightedItem();
    } else if (typedItem && !selection.some((item) => item.value === typedItem.value)) {
      e.preventDefault();
      selectItem(typedItem);
    } else if (required && !multiple && !selection.length && inputValue) {
      // The typed text is not submitted, so a required field without a selection must not submit the form.
      e.preventDefault();
    } else if (!multiple && selection.length && !isSameLabel(getSelectionText(), inputValue)) {
      // The form would submit the selection while the field shows another text.
      e.preventDefault();
    }
  }

  // The text of a single selection, the one the input shows once it loses the focus.
  function getSelectionText(): string {
    if (!selection.length) {
      return '';
    }

    return selection[0].isNewElement ? selection[0].value : selection[0].label;
  }

  function removeTag(item: ComboboxOptionItem): void {
    resetTagFocus();
    deselectItem(item);
  }

  function resetTagFocus(): void {
    setFocusedTagIndex(-1);
  }

  return (
    <div // eslint-disable-line jsx-a11y/no-static-element-interactions
      className={ classNames(
        style['combobox-control'],
        { [style['combobox-control--disabled']]: disabled },
        { [style['combobox-control--invalid']]: invalid },
        { [style['combobox-control--focused']]: isFocused },
        { [style['combobox-control--open-bottom']]: isOpen && contentPosition === POPOVER_POSITION.bottom },
        { [style['combobox-control--open-top']]: isOpen && contentPosition === POPOVER_POSITION.top },
        { [style['combobox-control--read-only']]: readOnly },
        className,
      )}
      data-ods="combobox-control"
      id={ controlId }
      onBlur={ handleBlur }
      ref={ ref }
      { ...props }>
      {
        multiple && selection.map((item, index) => (
          <Tag
            className={ classNames(
              { [style['combobox-control__tag--focused']]: isInteractive && focusedTagIndex === index },
            )}
            disabled={ disabled || readOnly }
            key={ item.value }
            onClick={ () => removeTag(item) }
            status={ TAG_STATUS.accent }
            tabIndex={ -1 }
            value={ item.value }>
            { item.label }
          </Tag>
        ))
      }

      <div className={ style['combobox-control__field'] }>
        <Input
          aria-activedescendant={ highlightedOptionValue ? getOptionId(controlId, highlightedOptionValue) : '' }
          aria-autocomplete="list"
          aria-controls={ contentId }
          aria-expanded={ isOpen ? 'true' : 'false' }
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          className={ style['combobox-control__field__input'] }
          clearable={ clearable }
          disabled={ disabled }
          i18n={ i18n }
          id={ id || fieldContext?.id }
          invalid={ invalid }
          loading={ loading }
          locale={ locale }
          onChange={ (e) => {
            resetTagFocus();

            // An emptied field holds no value: the clear button and the erased text both deselect.
            if (!multiple && !e.target.value && selection.length) {
              setSelection([]);
            }

            setInputValue(e.target.value);
            setIsOpen(true);
          }}
          onClick={ () => setIsOpen(true) }
          onFocus={ () => setIsFocused(true) }
          onKeyDown={ handleInputKeyDown }
          placeholder={ placeholder }
          readOnly={ readOnly }
          ref={ inputRef }
          required={ multiple ? false : required }
          role="combobox"
          spellCheck="false"
          value={ inputValue } />

        <button
          aria-hidden="true"
          className={ classNames(
            style['combobox-control__field__caret'],
            { [style['combobox-control__field__caret--disabled']]: disabled },
          )}
          onClick={ () => {
            inputRef.current?.click();
            inputRef.current?.focus();
          }}
          // We use an unfocusable button here to get a populated relatedTarget on container blur event
          tabIndex={ -1 }
          type="button">
          <Icon
            className={ classNames(
              style['combobox-control__field__caret__icon'],
              { [style['combobox-control__field__caret__icon--open']]: isOpen },
            )}
            name={ ICON_NAME.chevronDown } />
        </button>
      </div>

      {
        // The input shows the label: these submit the selected values, as a native select would.
        // Disabled with the field, they are left out of the form data, as the options of a disabled select.
        // Rendered last, so that the first input of the control stays the visible one.
        name && selection.map((item) => (
          <input
            disabled={ disabled }
            key={ item.value }
            name={ name }
            type="hidden"
            value={ item.value } />
        ))
      }
    </div>
  );
});

ComboboxControl.displayName = 'ComboboxControl';

export {
  ComboboxControl,
  type ComboboxControlProp,
};
