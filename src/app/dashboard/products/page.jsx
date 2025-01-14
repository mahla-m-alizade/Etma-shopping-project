'use client';
import { getProducts } from '@/api/endpoint';
import Container from '@/components/pages/layout/container/Container';
import ProductTable from '@/components/pages/product-list/ProductTable';
import useFetchOnce from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();
  const { value: businessId } = usePersistentState('businessId');
  const { data: tableBody } = useFetchOnce(getProducts, { businessId });
  const tableHeader = [
    { id: 1, name: 'تصویر', align: 'text-right' },
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 7, name: 'تاریخ انتشار', align: 'text-center' },
    { id: 5, name: 'وضعیت ثبت', align: 'text-center' },
    { id: 5, name: 'وضعیت محصول', align: 'text-center' },
    { id: 4, name: 'قیمت', align: 'text-center' },
    { id: 6, name: 'توضیحات', align: 'text-center' },
    { id: 8, name: 'عملیات', align: 'pl-8 text-left' }
  ];

  const headerActions = [
    <button
      key="add-product"
      className="bg-primary text-white px-3 py-2 shadow-lg"
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      محصول جدید
    </button>
  ];

  return (
    <Container title="محصولات" headerActions={headerActions}>
      <ProductTable tableBody={tableBody} tableHeader={tableHeader} />
    </Container>
  );
}
