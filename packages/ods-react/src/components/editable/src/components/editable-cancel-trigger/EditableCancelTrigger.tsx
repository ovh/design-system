import { type FC, type JSX, forwardRef } from 'react';
import { type AsChildProp, AsChildSlot } from '../../../../../helpers/AsChild';
import { useI18n } from '../../../../../hooks/useI18n';
import { composeEventHandlers } from '../../../../../utils/event';
import { BUTTON_EMPHASIS, BUTTON_SIZE, BUTTON_STATUS, Button, type ButtonProp } from '../../../../button/src';
import { ICON_NAME, Icon } from '../../../../icon/src';
import { EDITABLE_I18N, TRANSLATION } from '../../constants/editable-i18n';
import { useEditable } from '../../contexts/useEditable';

type EditableCancelTriggerProp = AsChildProp<ButtonProp>

/**
 * @param {boolean|optional} asChild - Use the provided child element as the default rendered element, combining their props and behavior. Be careful to pass an actual Node, not a Fragment.
 */
const EditableCancelTrigger: FC<EditableCancelTriggerProp> = forwardRef(({
  asChild,
  ...props
}, ref): JSX.Element => {
  // Only the Button variant types onClick, but the asChild one passes it on too.
  const { onClick, ...otherProps } = props as ButtonProp;
  const { i18n, locale, onCancel, setIsEditing } = useEditable();
  const { translate } = useI18n(TRANSLATION, locale, i18n);
  const sharedProps = {
    'aria-label': translate(EDITABLE_I18N.cancelButton),
    'data-ods': 'editable-cancel-trigger',
    onClick: composeEventHandlers(onClick, onCancelClick),
    ref,
  };

  function onCancelClick(): void {
    setIsEditing(false);
    onCancel?.();
  }

  return (
    asChild
      ? <AsChildSlot
        { ...sharedProps }
        { ...otherProps } />
      : <Button
        emphasis={ BUTTON_EMPHASIS.low }
        size={ BUTTON_SIZE.sm }
        status={ BUTTON_STATUS.neutral }
        { ...sharedProps }
        { ...otherProps }>
        <Icon name={ ICON_NAME.xmark } />
      </Button>
  );
});

EditableCancelTrigger.displayName = 'EditableCancelTrigger';

export {
  EditableCancelTrigger,
  type EditableCancelTriggerProp,
};
