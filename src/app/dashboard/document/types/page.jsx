'use client';
import { getDocumentType, handleDocumentType } from '@/api/apis';
import DocumentTypeModal from '@/components/pages/document/type/DocumentTypeModal';
import DocumentTypeTable from '@/components/pages/document/type/DocumentTypeTable';
import Container from '@/components/pages/layout/container/Container';
import { useNotification } from '@/context/notificationContext';
import useFetch from '@/hooks/useFetch';
import { Suspense, lazy, useState } from 'react';

const DeleteModal = lazy(() => import('@/components/base/modal/DeleteModal'));

export default function DocumentTypesPage() {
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
  } = useFetch(getDocumentType, { idSelected: null });

  const tableHeader = [
    { id: 0, name: '#', align: 'text-center' },
    { id: 1, name: 'عنوان', align: 'text-center' },
    { id: 2, name: 'توضیحات', align: 'text-center' },
    { id: 3, name: 'عملیات', align: 'pr-8 text-center' }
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
    const res = await handleDocumentType({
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
      key="add-type"
      className={`${tableBody?.length > 0 ? 'text-gray-600 px-4 py-3  border-2 font-semibold' : 'hidden'} `}
      onClick={() => {
        setId(null);
        setEditOpen(true);
        setSelectedData(null);
      }}
    >
      افزودن نوع سند
    </button>
  ];

  return (
    <Container
      title="انواع اسناد"
      headerActions={headerActions}
      loading={loading}
    >
      <Suspense>
        <DocumentTypeTable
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
        <DocumentTypeModal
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
          title="نوع سند"
          onConfirm={onDeleteConfirm}
        />
      </Suspense>
    </Container>
  );
}
