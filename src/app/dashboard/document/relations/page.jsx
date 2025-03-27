'use client';

import {
  getDocumentGroupTypeRelation,
  handleDocumentRelationGroupType
} from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import DeleteModal from '@/components/base/modal/DeleteModal';
import DocumentRelationModal from '@/components/pages/document/relations/DocumentRelationModal';
import DocumentRelationTable from '@/components/pages/document/relations/DocumentRelationTable';
import Container from '@/components/pages/layout/container/Container';
import { useNotification } from '@/context/notificationContext';
import useFetch from '@/hooks/useFetch';
import { Suspense, useState } from 'react';

export default function DocumentRelationsPage() {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [id, setId] = useState(null);
  const [selectedData, setSelectedData] = useState(null);
  const { setError, setText } = useNotification();

  const {
    data: tableBody,
    loading,
    refetch
  } = useFetch(getDocumentGroupTypeRelation, { groupId: null });

  const tableHeader = [
    { id: 1, name: 'ردیف', align: 'text-center' },
    { id: 2, name: 'عنوان', align: 'text-center' },
    { id: 3, name: 'توضیحات', align: 'text-center' },
    { id: 4, name: 'عملیات', align: 'text-center' }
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
    const res = await handleDocumentRelationGroupType({
      groupId: null,
      typeId: id,
      isDeleted: 1
    });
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
      key="add-relation"
      className={`${tableBody?.length > 0 ? 'bg-primary text-white px-3 py-2 shadow-lg' : 'hidden'}`}
      onClick={() => {
        setId(null);
        setEditOpen(true);
        setSelectedData(null);
      }}
    >
      افزودن رابطه سند
    </button>
  ];

  return (
    <Container
      title="روابط سند"
      headerActions={headerActions}
      loading={loading}
    >
      <Suspense fallback={<BoxLoader className="w-full h-full" />}>
        <DocumentRelationTable
          tableHeader={tableHeader}
          tableBody={tableBody}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          setId={setId}
          setEditOpen={setEditOpen}
          setSelectedData={setSelectedData}
        />
      </Suspense>
      <Suspense fallback={<div>Loading modal...</div>}>
        <DocumentRelationModal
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
          title="رابطه سند"
          onConfirm={onDeleteConfirm}
        />
      </Suspense>
    </Container>
  );
}
