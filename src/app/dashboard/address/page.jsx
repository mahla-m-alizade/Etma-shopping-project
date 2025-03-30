'use client';
import { getAddress, handleAddress } from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import Container from '@/components/pages/layout/container/Container';
import { useNotification } from '@/context/notificationContext';
import useFetch from '@/hooks/useFetch';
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
  const { setError, setText } = useNotification();
  const {
    data: tableBody,
    loading,
    error,
    refetch
  } = useFetch(getAddress, { idSelected: null });

  console.log('loading Address ', loading);

  const tableHeader = [
    { id: 0, name: '#', align: 'text-center' },
    { id: 1, name: 'عنوان', align: 'text-center' },
    { id: 2, name: 'کد پستی', align: 'text-center' },
    { id: 3, name: 'کشور', align: 'text-center' },
    { id: 4, name: 'استان', align: 'text-center' },
    { id: 5, name: 'شهر', align: 'text-center' },
    { id: 6, name: 'محله', align: 'text-center' },
    { id: 7, name: 'آدرس', align: 'text-center' },
    { id: 8, name: 'عملیات', align: 'pr-8 text-center' }
  ];

  const handleEdit = (id) => {
    setEditOpen(true);
    setId(id);
    setSelectedData(tableBody.filter(({ id: itemId }) => itemId === id)[0]);
  };

  const handleDelete = (id) => {
    setId(id);
    setSelectedData(tableBody.filter(({ id: itemId }) => itemId === id)[0]);
    setDeleteOpen(true);
  };

  const onDeleteConfirm = async () => {
    const res = await handleAddress({
      ...selectedData,
      selectedID: id,
      isDeleted: 1
    });
    if (res.Status === 1) {
      refetch();
      setDeleteOpen(false);
      setText(res.Meesage);
    } else {
      setError(res.Meesage);
    }
  };

  const headerActions = [
    <button
      key="add-address"
      className={`${tableBody?.length > 0 ? 'bg-primary text-white px-3 py-2 shadow-lg' : 'hidden'} `}
      onClick={() => {
        setId(null);
        setEditOpen(true);
        setSelectedData(null);
      }}
    >
      آدرس جدید
    </button>
  ];

  return (
    <Container title="آدرس ها" headerActions={headerActions} loading={loading}>
      <Suspense>
        <AddressTable
          tableBody={tableBody}
          tableHeader={tableHeader}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          loading={loading}
          setId={setId}
          setEditOpen={setEditOpen}
          setSelectedData={setSelectedData}
        />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <RegisterAddressModal
          prevData={selectedData}
          open={editOpen}
          setOpen={setEditOpen}
          id={id}
          refetch={refetch}
        />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <DeleteModal
          open={deleteOpen}
          setOpen={setDeleteOpen}
          title="آدرس"
          onConfirm={onDeleteConfirm}
        />
      </Suspense>
    </Container>
  );
}
