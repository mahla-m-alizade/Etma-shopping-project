'use client';
import Container from '@/components/pages/layout/container/Container';
import ProductTable2 from '@/components/pages/product-list/ProductTable';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();

  const headerActions = [
    <button
      key="add-product"
      className="bg-primary text-white px-3 py-2 shadow-lg"
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      محدوده جدید
    </button>
  ];

  return (
    <Container title="محدوده های عرضه" headerActions={headerActions}>
      <ProductTable2 />
    </Container>
  );
}
