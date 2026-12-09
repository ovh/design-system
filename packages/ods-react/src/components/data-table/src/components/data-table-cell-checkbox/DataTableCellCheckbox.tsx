import { type Row } from '@tanstack/react-table';
import { type JSX } from 'react';
import { useI18n } from '../../../../../hooks/useI18n';
import { Checkbox, CheckboxControl, CheckboxLabel } from '../../../../checkbox/src';
import { VisuallyHidden } from '../../../../visually-hidden/src';
import { DATA_TABLE_I18N, TRANSLATION } from '../../constants/data-table-i18n';
import { useDataTable } from '../../contexts/useDataTable';

interface DataTableCellCheckboxProp<T> {
  row: Row<T>;
}

const DataTableCellCheckbox = <T,>({
  row,
}: DataTableCellCheckboxProp<T>): JSX.Element => {
  const { i18n, locale } = useDataTable();
  const { translate } = useI18n(TRANSLATION, locale, i18n);

  return (
    <Checkbox
      checked={ row.getIsSelected() }
      disabled={ !row.getCanSelect() }
      onCheckedChange={ ({ checked }) => row.toggleSelected(!!checked) }>
      <CheckboxControl />

      <VisuallyHidden>
        <CheckboxLabel>
          { translate(DATA_TABLE_I18N.selectRow) }
        </CheckboxLabel>
      </VisuallyHidden>
    </Checkbox>
  );
};

DataTableCellCheckbox.displayName = 'DataTableCellCheckbox';

export {
  DataTableCellCheckbox,
  type DataTableCellCheckboxProp,
};
