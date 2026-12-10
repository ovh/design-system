import { DATA_TABLE_I18N, DataTable, DataTableBody, type DataTableColumnDef, DataTableHead } from '../../src';

export default {
  component: DataTable,
  title: 'Tests rendering',
};

type Person = {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  role: string;
  uuid: string;
};

const sampleData: Person[] = [
  {
    age: 30,
    email: 'john.doe@example.com',
    firstName: 'John',
    id: '1',
    lastName: 'Doe',
    role: 'Admin',
    uuid: '5ae49b94-9ceb-4612-a087-4079a812bb0b',
  },
  {
    age: 25,
    email: 'jane.smith@example.com',
    firstName: 'Jane',
    id: '2',
    lastName: 'Smith',
    role: 'User',
    uuid: 'fb1c391c-bd88-4b96-ba39-8ab2a95d50bd',
  },
  {
    age: 35,
    email: 'bob.johnson@example.com',
    firstName: 'Bob',
    id: '3',
    lastName: 'Johnson',
    role: 'Manager',
    uuid: 'a83a58a6-a007-47f0-b04b-83989e502171',
  },
];

const sampleColumns: DataTableColumnDef<Person>[] = [
  { accessorKey: 'firstName', header: 'First Name', id: 'firstName' },
  { accessorKey: 'lastName', header: 'Last Name', id: 'lastName' },
  { accessorKey: 'age', header: 'Age', id: 'age' },
  { accessorKey: 'email', header: 'Email', id: 'email' },
  { accessorKey: 'role', header: 'Role', id: 'role' },
];

export const notSortable = () => (
  <DataTable
    columns={ sampleColumns }
    data={ sampleData }
    data-testid="not-sortable"
    enableSorting={ false }>
    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const sortable = () => (
  <DataTable
    columns={ sampleColumns }
    data={ sampleData }
    data-testid="sortable"
    locale="en">
    <DataTableHead />

    <DataTableBody />
  </DataTable>
);

export const sortableTranslated = () => (
  <DataTable
    columns={ sampleColumns }
    data={ sampleData }
    data-testid="sortable-translated"
    i18n={{ [DATA_TABLE_I18N.sortableColumn]: 'Activate to sort' }}>
    <DataTableHead />

    <DataTableBody />
  </DataTable>
);
