'use client';
import { getAddress, getProductSupplyRange } from '@/api/endpoint';
import AddressTable from '@/components/pages/addresses/AddressTable';
import Container from '@/components/pages/layout/container/Container';
import SupplyRangeTable from '@/components/pages/supplyRange/supplyRangeTable';
import { useBusinessId } from '@/hooks/useBusinessId';
import useFetchOnce from '@/hooks/useFetch';
import { useRouter } from 'next/navigation';

export default function Page({ children, title }) {
  const router = useRouter();
  const { businessId } = useBusinessId();
  const { data: tableBody } = useFetchOnce(getProductSupplyRange, { idSelected: null });
  const tableHeader = [
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 5, name: 'کشور', align: 'text-center' },
    { id: 5, name: 'استان', align: 'text-center' },
    { id: 4, name: 'شهر', align: 'text-center' },
    { id: 4, name: 'محله', align: 'text-center' },
    { id: 8, name: 'عملیات', align: 'pl-8 text-left' }
  ];

  const headerActions = [
    <button
      key="add-product"
      className="bg-primary text-white px-3 py-2 shadow-lg"
      onClick={() => router.push('/dashboard/products/add-product')}
    >
      آدرس جدید
    </button>
  ];

  return (
    <Container title='محدوده های عرضه' headerActions={headerActions}>
      <SupplyRangeTable tableBody={tableBody} tableHeader={tableHeader} />
    </Container>
  );
}
