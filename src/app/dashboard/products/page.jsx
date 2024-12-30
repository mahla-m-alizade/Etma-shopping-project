'use client';
import Container from '@/components/base/pages/dashboard/container/container';
import ProductTable2 from '@/components/base/pages/store/product-list/ProductTable2';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();

  const headerActions = [
    <button
      key="add-product"
      className="bg-primary text-white px-3 py-2"
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      محصول جدید
    </button>,
    <button
      key="view-products"
      className="bg-secondary text-white px-3 py-2"
      onClick={() => router.push('/dashboard/products')}
    >
      مشاهده محصولات
    </button>
  ];

  return (
    <Container title="محصولات" headerActions={headerActions}>
      <ProductTable2 />
    </Container>
  );
}
