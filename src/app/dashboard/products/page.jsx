'use client';
import { getProducts } from '@/api/apis';
import TableFilter from '@/components/base/table/TableFilter';
import Container from '@/components/pages/layout/container/Container';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import useTableFilter from '@/hooks/useTableFilter';
import { useRouter } from 'next/navigation';
import { lazy } from 'react';
//lazy imports
const ProductTable = lazy(
  () => import('@/components/pages/product-list/ProductTable')
);

//constants
const filterConfig = [
  { type: 'text', key: 'name', label: 'عنوان', placeholder: 'جستجوی عنوان' },
  { type: 'multi-select', key: 'statusApprovalName', label: 'وضعیت محصول	' }
];

export default function Page({ children, title }) {
  const router = useRouter();
  const { value: businessId } = usePersistentState('businessId');
  const { data: tableBody, loading } = useFetch(getProducts, {
    businessId
    // isExist: true
  });
  //data from filters
  const { filters, setFilterValue, filteredData, selectOptionsMap } =
    useTableFilter(tableBody, filterConfig);

  const tableHeader = [
    { id: 0, name: '#', align: 'text-right' },
    { id: 1, name: 'تصویر', align: 'text-right' },
    { id: 2, name: 'عنوان', align: 'text-right' },
    { id: 3, name: 'تاریخ انتشار', align: 'text-center' },
    { id: 5, name: 'وضعیت ثبت', align: 'text-center' },
    { id: 6, name: 'وضعیت محصول', align: 'text-center' },
    { id: 7, name: 'قیمت', align: 'text-center' },
    { id: 8, name: 'توضیحات', align: 'text-center' },
    { id: 9, name: 'عملیات', align: 'pl-8 text-left' }
  ];

  const headerActions = [
    <button
      key="add-product"
      className={`${filteredData?.length > 0 ? 'text-gray-600 px-4 py-3  border-2 font-semibold' : 'hidden'} `}
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      محصول جدید
    </button>
  ];

  return (
    <Container title="محصولات" headerActions={headerActions} loading={loading}>
      <TableFilter
        filtersConfig={filterConfig}
        filters={filters}
        setFilterValue={setFilterValue}
        selectOptionsMap={selectOptionsMap}
      />
      <ProductTable
        tableBody={filteredData}
        tableHeader={tableHeader}
        loading={loading}
      />
    </Container>
  );
}
