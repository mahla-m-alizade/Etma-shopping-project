'use client';
import { getProductSupplyRange } from '@/api/endpoint';
import RegisterAddressModal from '@/components/pages/addresses/RegisterAddressModal';
import Container from '@/components/pages/layout/container/Container';
import SupplyRangeTable from '@/components/pages/supplyRange/supplyRangeTable';
import useFetchOnce from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Page({ children, title }) {
  const router = useRouter();
  const [open, setOpen] = useState(true)
  const { value: businessId } = usePersistentState('businessId');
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
      <RegisterAddressModal open={open} setOpen={setOpen} />
    </Container>
  );
}
