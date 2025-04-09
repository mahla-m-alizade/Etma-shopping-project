'use client';
import { getProducts } from '@/api/apis';
import Container from '@/components/pages/layout/container/Container';
import ProductTable from '@/components/pages/product-list/ProductTable';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();
  const { value: businessId } = usePersistentState('businessId');
  const { data: tableBody, loading } = useFetch(getProducts, {
    businessId,
    isExist: 1,
    pageIndex: 1,
    pageCount: null
  });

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
      className={`${tableBody?.length > 0 ? 'bg-primary text-white px-3 py-2 shadow-lg' : 'hidden'} `}
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      محصول جدید
    </button>
  ];

  return (
    <Container title="محصولات" headerActions={headerActions} loading={loading}>
      <ProductTable
        tableBody={tableBody}
        tableHeader={tableHeader}
        loading={loading}
      />
    </Container>
  );
}
