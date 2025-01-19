'use client';
import { getAddress, handleAddress } from '@/api/apis';
import Container from '@/components/pages/layout/container/Container';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { Suspense, lazy, useState } from 'react';

const AddressTable = lazy(
  () => import('@/components/pages/addresses/AddressTable')
);
const RegisterAddressModal = lazy(
  () => import('@/components/pages/addresses/AddressModal')
);
const DeleteModal = lazy(() => import('@/components/base/modal/DeleteModal'));

export default function Page() {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [id, setId] = useState(null);
  const [selectedData, setSelectedData] = useState(null);
  const { value: businessId } = usePersistentState('businessId');
  const {
    data: tableBody,
    error,
    isLoading
  } = useFetch(getAddress, { idSelected: null });


  const tableHeader = [
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 2, name: 'کد پستی', align: 'text-center' },
    { id: 3, name: 'کشور', align: 'text-center' },
    { id: 4, name: 'استان', align: 'text-center' },
    { id: 5, name: 'شهر', align: 'text-center' },
    { id: 6, name: 'محله', align: 'text-center' },
    { id: 7, name: 'آدرس', align: 'text-center' },
    { id: 8, name: 'عملیات', align: 'pl-8 text-left' }
  ];

  const handleEdit = (id) => {
    setEditOpen(true);
    setId(id);
    setSelectedData(tableBody.filter(({ id: itemId }) => itemId === id)[0]);
  };
  const handleDelete = async (id) => {
    await handleAddress({
      selectedID: id
    });
  };

  const headerActions = [
    <button
      key="add-address"
      className="bg-primary text-white px-3 py-2 shadow-lg"
      onClick={() => setEditOpen(true)}
    >
      آدرس جدید
    </button>
  ];

  return (
    <Container title="آدرس ها" headerActions={headerActions}>
      <Suspense fallback={<div>Loading table...</div>}>
        <AddressTable
          tableBody={tableBody}
          tableHeader={tableHeader}
          handleEdit={handleEdit}
          handleDelete={(id) => {
            setDeleteOpen(true);
            setId(id);
          }}
        />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <RegisterAddressModal prevData={selectedData} open={editOpen} setOpen={setEditOpen} id={id} />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <DeleteModal open={deleteOpen} setOpen={setDeleteOpen} title="آدرس" onConfirm={handleDelete} />
      </Suspense>
    </Container>
  );
}
