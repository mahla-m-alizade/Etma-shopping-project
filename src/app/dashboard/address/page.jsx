'use client';
import Container from '@/components/base/pages/dashboard/container/container';
import ProductTable2 from '@/components/base/pages/store/product-list/ProductTable2';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();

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
