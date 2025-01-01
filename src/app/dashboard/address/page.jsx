'use client';
import Container from '@/components/pages/layout/container/Container';
import ProductTable2 from '@/components/pages/product-list/ProductTable';
import useFetchOnce from '@/hooks/useFetch';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();
  const { data: provinces } = useFetchOnce(getGeo, {
    actcode: '2',
    IdSelected: null
  });

  const headerActions = [
    <button
      key="add-product"
      className="bg-primary text-white px-3 py-2 mr-1"
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      آدرس جدید
    </button>
  ];

  return (
    <Container title="آدرس ها" headerActions={headerActions}>
      <ProductTable2 />
    </Container>
  );
}
