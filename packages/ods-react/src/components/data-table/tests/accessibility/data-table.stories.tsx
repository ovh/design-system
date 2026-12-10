import { useState } from 'react';
import { DATA_TABLE_I18N, DataTable, DataTableBody, type DataTableColumnDef, DataTableEmpty, DataTableHead, type DataTableSortingState } from '../../src';

export default {
  component: DataTable,
  title: 'Tests accessibility',
};

type Person = {
  firstName: string;
  id: string;
  role: string;
};

const data: Person[] = [
  { firstName: 'John', id: '1', role: 'Admin' },
  { firstName: 'Jane', id: '2', role: 'User' },
  { firstName: 'Bob', id: '3', role: 'Manager' },
];

const columns: DataTableColumnDef<Person>[] = [
  { accessorKey: 'firstName', header: 'First name', id: 'firstName' },
  { accessorKey: 'role', header: 'Role', id: 'role' },
];

export const Default = () => (
  <DataTable
    columns={ columns }
    data={ data }
    locale="en">
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const Empty = () => (
  <DataTable
    columns={ columns }
    data={ [] }
    locale="en">
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />

    <DataTableEmpty>No member yet</DataTableEmpty>
  </DataTable>
);

export const Loading = () => (
  <DataTable
    columns={ columns }
    data={ data }
    loading
    locale="en">
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const MultipleSelection = () => (
  <DataTable
    columns={ columns }
    data={ data }
    enableRowSelection
    enableSorting={ false }
    locale="en">
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const MultipleSelectionFrench = () => (
  <DataTable
    columns={ columns }
    data={ data }
    enableRowSelection
    enableSorting={ false }
    locale="fr">
    <caption>Membres de l’équipe</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const SingleSelection = () => (
  <DataTable
    columns={ columns }
    data={ data }
    enableMultiRowSelection={ false }
    enableRowSelection
    enableSorting={ false }
    locale="en">
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const MultipleSelectionCustomLabels = () => (
  <DataTable
    columns={ columns }
    data={ data }
    enableRowSelection
    enableSorting={ false }
    i18n={{
      [DATA_TABLE_I18N.selectAllRows]: 'Select every member',
      [DATA_TABLE_I18N.selectRow]: 'Select this member',
    }}>
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const SingleSelectionCustomLabels = () => (
  <DataTable
    columns={ columns }
    data={ data }
    enableMultiRowSelection={ false }
    enableRowSelection
    enableSorting={ false }
    i18n={{
      [DATA_TABLE_I18N.selectionColumn]: 'Pick',
      [DATA_TABLE_I18N.selectRow]: 'Pick this member',
    }}>
    <caption>Team members</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const Sorting = () => {
  const [sorting, setSorting] = useState<DataTableSortingState>([{ desc: true, id: 'firstName' }]);

  return (
    <DataTable
      columns={ columns.map((column) => column.id === 'role' ? { ...column, enableSorting: false } : column) }
      data={ data }
      locale="en"
      onSortingChange={ setSorting }
      state={{ sorting }}>
      <caption>Team members</caption>

      <DataTableHead />

      <DataTableBody />
    </DataTable>
  );
};
