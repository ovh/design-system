import { type JSX } from 'react';
import { useI18n } from '../../../../../hooks/useI18n';
import { VisuallyHidden } from '../../../../visually-hidden/src';
import { DATA_TABLE_I18N, TRANSLATION } from '../../constants/data-table-i18n';
import { useDataTable } from '../../contexts/useDataTable';

const DataTableHeaderCellRadio = (): JSX.Element => {
  const { i18n, locale } = useDataTable();
  const { translate } = useI18n(TRANSLATION, locale, i18n);

  // Single selection has no select-all control: the column header still gets a name, so that it is not announced empty.
  return (
    <VisuallyHidden>
      { translate(DATA_TABLE_I18N.selectionColumn) }
    </VisuallyHidden>
  );
};

DataTableHeaderCellRadio.displayName = 'DataTableHeaderCellRadio';

export {
  DataTableHeaderCellRadio,
};
