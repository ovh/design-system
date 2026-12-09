import { DATA_TABLE_I18N, DataTable, DataTableBody, type DataTableColumnDef, DataTableHead } from '../../src';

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

export const multipleSelection = () => (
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

export const multipleSelectionFrench = () => (
  <DataTable
    columns={ columns }
    data={ data }
    enableRowSelection
    enableSorting={ false }
    locale="fr">
    <caption>Membres de l'équipe</caption>

    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const singleSelection = () => (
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

export const multipleSelectionCustomLabels = () => (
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

export const singleSelectionCustomLabels = () => (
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
