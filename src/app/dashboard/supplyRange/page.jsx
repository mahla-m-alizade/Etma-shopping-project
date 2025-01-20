'use client';
import { getSupplyRange, handleAddress } from '@/api/apis';
import Container from '@/components/pages/layout/container/Container';
import SupplyRangeTable from '@/components/pages/supplyRange/supplyRangeTable';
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
    refetch
  } = useFetch(getSupplyRange, { idSelected: null });

  console.log({ tableBody })


  const tableHeader = [
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 2, name: 'کشور ها', align: 'text-center' },
    { id: 3, name: 'استان ها', align: 'text-center' },
    { id: 4, name: 'شهر ها', align: 'text-center' },
    { id: 5, name: 'محله ها', align: 'text-center' },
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
    const res = await handleAddress({
      ...selectedData,
      countryID: 1,
      selectedID: id,
      isDeleted: 1
    });
    if (res[0].Status === 1) {
      refetch();
      setDeleteOpen(false);
    }
  };

  const headerActions = [
    <button
      key="add-address"
      className="bg-primary text-white px-3 py-2 shadow-lg"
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
    <Container title="محدوده های عرضه" headerActions={headerActions}>
      <Suspense fallback={<div>Loading table...</div>}>
        <SupplyRangeTable
          tableBody={tableBody}
          tableHeader={tableHeader}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <RegisterAddressModal prevData={selectedData} open={editOpen} setOpen={setEditOpen} id={id} refetch={refetch} />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <DeleteModal open={deleteOpen} setOpen={setDeleteOpen} title="آدرس" onConfirm={onDeleteConfirm} />
      </Suspense>
    </Container>
  );
}
