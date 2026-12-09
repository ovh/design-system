import { type Table } from '@tanstack/react-table';
import { type JSX } from 'react';
import { useI18n } from '../../../../../hooks/useI18n';
import { Checkbox, CheckboxControl, CheckboxLabel } from '../../../../checkbox/src';
import { VisuallyHidden } from '../../../../visually-hidden/src';
import { DATA_TABLE_I18N, TRANSLATION } from '../../constants/data-table-i18n';
import { useDataTable } from '../../contexts/useDataTable';

interface DataTableHeaderCellCheckboxProp<T> {
  table: Table<T>;
}

const DataTableHeaderCellCheckbox = <T,>({
  table,
}: DataTableHeaderCellCheckboxProp<T>): JSX.Element => {
  const { i18n, locale } = useDataTable();
  const { translate } = useI18n(TRANSLATION, locale, i18n);

  function getCheckedState(): boolean | 'indeterminate' {
    if (table.getIsAllRowsSelected()) {
      return true;
    }
    return table.getIsSomeRowsSelected() ? 'indeterminate' : false;
  }

  return (
    <Checkbox
      checked={ getCheckedState() }
      onCheckedChange={ ({ checked }) => table.toggleAllRowsSelected(!!checked) }>
      <CheckboxControl />

      <VisuallyHidden>
        <CheckboxLabel>
          { translate(DATA_TABLE_I18N.selectAllRows) }
        </CheckboxLabel>
      </VisuallyHidden>
    </Checkbox>
  );
};

DataTableHeaderCellCheckbox.displayName = 'DataTableHeaderCellCheckbox';

export {
  DataTableHeaderCellCheckbox,
  type DataTableHeaderCellCheckboxProp,
};
