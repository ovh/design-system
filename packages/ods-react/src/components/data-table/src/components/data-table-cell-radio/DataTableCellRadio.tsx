import { type Row } from '@tanstack/react-table';
import { type JSX } from 'react';
import { useI18n } from '../../../../../hooks/useI18n';
import { Radio, RadioControl, RadioGroup, RadioLabel } from '../../../../radio-group/src';
import { VisuallyHidden } from '../../../../visually-hidden/src';
import { DATA_TABLE_I18N, TRANSLATION } from '../../constants/data-table-i18n';
import { useDataTable } from '../../contexts/useDataTable';

interface DataTableCellRadioProp<T> {
  row: Row<T>;
}

const DataTableCellRadio = <T,>({
  row,
}: DataTableCellRadioProp<T>): JSX.Element => {
  const { i18n, locale, table } = useDataTable();
  const { translate } = useI18n(TRANSLATION, locale, i18n);

  return (
    <RadioGroup
      disabled={ !row.getCanSelect() }
      onValueChange={ () => {
        table.toggleAllRowsSelected(false);
        row.toggleSelected(true);
      }}
      // @ts-ignore FIXME we need null value here, but not accepted by RadioGroup
      value={ row.getIsSelected() ? row.id : null }>
      <Radio value={ row.id }>
        <RadioControl />

        <VisuallyHidden>
          <RadioLabel>
            { translate(DATA_TABLE_I18N.selectRow) }
          </RadioLabel>
        </VisuallyHidden>
      </Radio>
    </RadioGroup>
  );
};

DataTableCellRadio.displayName = 'DataTableCellRadio';

export {
  DataTableCellRadio,
  type DataTableCellRadioProp,
};
