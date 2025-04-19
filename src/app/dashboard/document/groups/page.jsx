'use client';
import { getDocumentGroup, handleDocumentGroup } from '@/api/apis';
import DocumentGroupModal from '@/components/pages/document/groups/DocumentGroupModal';
import DocumentGroupTable from '@/components/pages/document/groups/DocumentGroupTable';
import Container from '@/components/pages/layout/container/Container';
import { useNotification } from '@/context/notificationContext';
import useFetch from '@/hooks/useFetch';
import { Suspense, lazy, useState } from 'react';

const DeleteModal = lazy(() => import('@/components/base/modal/DeleteModal'));

export default function DocumentGroupsPage() {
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
  } = useFetch(getDocumentGroup, { idSelected: null });

  console.log('tableBody ===>', tableBody);

  const tableHeader = [
    { id: 0, name: '#', align: 'text-center' },
    { id: 1, name: 'عنوان', align: 'text-center' },
    { id: 2, name: 'نوع سند', align: 'text-center' },
    { id: 3, name: 'توضیحات', align: 'text-center' },
    { id: 4, name: 'عملیات', align: 'pr-8 text-center' }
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
    const res = await handleDocumentGroup({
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
      key="add-group"
      className={`${tableBody?.length > 0 ? 'bg-primary text-white px-3 py-2 shadow-lg' : 'hidden'} `}
      onClick={() => {
        setId(null);
        setEditOpen(true);
        setSelectedData(null);
      }}
    >
      افزودن گروه سند
    </button>
  ];

  return (
    <Container
      title="گروه‌های اسناد"
      headerActions={headerActions}
      loading={loading}
    >
      <Suspense>
        <DocumentGroupTable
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
        <DocumentGroupModal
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
          title="گروه سند"
          onConfirm={onDeleteConfirm}
        />
      </Suspense>
    </Container>
  );
}
