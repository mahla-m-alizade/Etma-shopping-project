'use client';
import { deleteSupplyRange, getSupplyRange } from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import Container from '@/components/pages/layout/container/Container';
import SupplyRangeModal from '@/components/pages/supplyRange/SupplyRangeModal';
import SupplyRangeTable from '@/components/pages/supplyRange/supplyRangeTable';
import { useNotification } from '@/context/notificationContext';
import useFetch from '@/hooks/useFetch';
import { Suspense, lazy, useState } from 'react';

// const AddressTable = lazy(
//   () => import('@/components/pages/addresses/AddressTable')
// );
// const RegisterAddressModal = lazy(
//   () => import('@/components/pages/addresses/AddressModal')
// );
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
  } = useFetch(getSupplyRange, { idSelected: null });

  const tableHeader = [
    { id: 0, name: '#', align: 'text-right' },
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 3, name: 'استان ها', align: 'text-right' },
    { id: 4, name: 'شهر ها', align: 'text-right' },
    { id: 5, name: 'محله ها', align: 'text-right' },
    { id: 8, name: 'عملیات', align: 'pl-8 text-left' }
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
    const res = await deleteSupplyRange({ id, isDeleted: 1 });
    if (res?.Status === 1) {
      setDeleteOpen(false);
      refetch();
      setText(res.Message);
    } else {
      setError(res.Message);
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
      محدوده جدید
    </button>
  ];

  return (
    <Container
      title="محدوده های عرضه"
      headerActions={headerActions}
      loading={loading}
    >
      <Suspense fallback={<BoxLoader className="w-full h-full" />}>
        <SupplyRangeTable
          tableHeader={tableHeader}
          tableBody={tableBody}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          setId={setId}
          setEditOpen={setEditOpen}
          setSelectedData={setSelectedData}
          loading={loading}
        />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <SupplyRangeModal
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
