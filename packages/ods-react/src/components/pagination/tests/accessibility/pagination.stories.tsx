import { Pagination, PaginationPageSelector, PaginationPageSizeSelector, type PaginationPageUrlDetail, PaginationPages } from '../../src';

export default {
  component: Pagination,
  title: 'Tests accessibility',
};

export const AllControls = () => (
  <Pagination
    aria-label="Pagination"
    totalItems={ 500 }>
    <PaginationPageSizeSelector />
    <PaginationPages />
    <PaginationPageSelector />
  </Pagination>
);

export const Default = () => (
  <Pagination
    aria-label="Pagination"
    totalItems={ 5000 }>
    <PaginationPages />
  </Pagination>
);

export const Disabled = () => (
  <Pagination
    aria-label="Pagination"
    disabled
    totalItems={ 500 }>
    <PaginationPages />
  </Pagination>
);

export const Links = () => (
  <Pagination
    aria-label="Products pagination"
    getPageUrl={ ({ page, pageSize }: PaginationPageUrlDetail) => `?page=${page}&size=${pageSize}` }
    totalItems={ 500 }>
    <PaginationPages />
  </Pagination>
);
