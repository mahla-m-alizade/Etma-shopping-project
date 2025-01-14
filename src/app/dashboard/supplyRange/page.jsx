'use client';

import { getProductSupplyRange } from '@/api/apis';
import Container from '@/components/pages/layout/container/Container';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useRouter } from 'next/navigation';
import { Suspense, lazy, useState } from 'react';

// Lazy import components
const RegisterAddressModal = lazy(
  () => import('@/components/pages/addresses/RegisterAddressModal')
);
const SupplyRangeTable = lazy(
  () => import('@/components/pages/supplyRange/supplyRangeTable')
);
const DeleteModal = lazy(() => import('@/components/base/modal/DeleteModal'));

export default function Page() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const { value: businessId } = usePersistentState('businessId');
  const {
    data: tableBody,
    error,
    isLoading
  } = useFetch(getProductSupplyRange, { idSelected: null });

  const tableHeader = [
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 2, name: 'کشور', align: 'text-center' },
    { id: 3, name: 'استان', align: 'text-center' },
    { id: 4, name: 'شهر', align: 'text-center' },
    { id: 5, name: 'محله', align: 'text-center' },
    { id: 6, name: 'عملیات', align: 'pl-8 text-left' }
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

  if (isLoading) {
    return <div>Loading...</div>; // Replace with a proper loader if needed
  }

  if (error) {
    return <div>Error fetching supply ranges: {error.message}</div>; // Error handling
  }

  const handleEdit = (id) => {
    setDeleteOpen(true);
  };
  const handleDelete = (id) => {
    setDeleteOpen(true);
  };

  return (
    <Container title="محدوده های عرضه" headerActions={headerActions}>
      <Suspense fallback={<div>Loading table...</div>}>
        <SupplyRangeTable tableBody={tableBody} tableHeader={tableHeader} />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <RegisterAddressModal open={open} setOpen={handleEdit} />
      </Suspense>
      <Suspense fallback={<div>Loading delete modal...</div>}>
        <DeleteModal open={deleteOpen} setOpen={handleDelete} />
      </Suspense>
    </Container>
  );
}
