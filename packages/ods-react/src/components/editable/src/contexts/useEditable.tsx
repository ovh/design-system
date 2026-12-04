import { type JSX, type ReactNode, createContext, useEffect, useState } from 'react';
import { useContext } from '../../../../utils/context';
import { type Locale } from '../../../../utils/locales';
import { type EDITABLE_I18N } from '../constants/editable-i18n';

interface EditableEditingChangeDetail {
  editing: boolean,
}

interface EditableRootProp {
  /**
   * The initial editing state of the editable. Use when you don't need to control the editing state of the editable.
   */
  defaultEditing?: boolean,
  /**
   * The controlled editing state of the editable.
   */
  editing?: boolean
  /**
   * Internal translations override.
   */
  i18n?: Partial<Record<EDITABLE_I18N, string>>,
  /**
   * The locale used for the translation of the internal elements.
   */
  locale?: Locale,
  /**
   * Callback fired when the cancel trigger is activated.
   */
  onCancel?: () => void
  /**
   * Callback fired when the editing state changes.
   */
  onEditChange?: (detail: EditableEditingChangeDetail) => void
  /**
   * Callback fired when the submit trigger is activated.
   */
  onSubmit?: () => void
}

interface EditableProviderProp extends EditableRootProp {
  children: ReactNode,
}

type EditableContextType = Omit<EditableProviderProp, 'children' | 'defaultEditing' | 'editing'> & {
  isEditing: boolean,
  setIsEditing: (value: boolean) => void,
};

const EditableContext = createContext<EditableContextType | undefined>(undefined);

function EditableProvider({
  children,
  defaultEditing,
  editing,
  i18n,
  locale,
  onCancel,
  onEditChange,
  onSubmit,
}: EditableProviderProp): JSX.Element {
  const [uncontrolledEditing, setUncontrolledEditing] = useState(defaultEditing ?? false);
  const isControlled = typeof editing === 'boolean';
  const isEditing = isControlled ? editing : uncontrolledEditing;

  const [change, setChange] = useState<{ editing: boolean }>();

  /* Sent once per user action, after the render, so that the field the action shows is there to
     focus. An effect on the state instead ran again with each new inline onEditChange, and missed
     the changes of a controlled editing. */
  useEffect(() => {
    if (change) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the change is sent once
      setChange(undefined);
      onEditChange?.(change);
    }
  }, [change, onEditChange]);

  function setIsEditing(value: boolean): void {
    if (value === isEditing) {
      return;
    }
    if (!isControlled) {
      setUncontrolledEditing(value);
    }
    setChange({ editing: value });
  }

  return (
    <EditableContext.Provider value={{
      i18n,
      isEditing,
      locale,
      onCancel,
      onEditChange,
      onSubmit,
      setIsEditing,
    }}>
      { children }
    </EditableContext.Provider>
  );
}

function useEditable(): EditableContextType {
  return useContext(EditableContext);
}

export {
  type EditableContextType,
  type EditableEditingChangeDetail,
  EditableProvider,
  type EditableProviderProp,
  type EditableRootProp,
  useEditable,
};
