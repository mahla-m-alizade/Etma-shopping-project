'use client';
import { getAddress, handleAddress } from '@/api/apis';
import TableFilter from '@/components/base/table/TableFilter';
import Container from '@/components/pages/layout/container/Container';
import { useNotification } from '@/context/notificationContext';
import useFetch from '@/hooks/useFetch';
import useTableFilter from '@/hooks/useTableFilter';
import { Suspense, lazy, useState } from 'react';
//lazy imports
const AddressTable = lazy(
  () => import('@/components/pages/addresses/AddressTable')
);
const RegisterAddressModal = lazy(
  () => import('@/components/pages/addresses/AddressModal')
);
const DeleteModal = lazy(() => import('@/components/base/modal/DeleteModal'));

//constants
const filterConfig = [
  { type: 'text', key: 'title', label: 'عنوان', placeholder: 'جستجوی عنوان' },
  { type: 'multi-select', key: 'countryName', label: 'کشور' },
  { type: 'multi-select', key: 'cityName', label: 'شهر' }
];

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
  //data from filters
  const { filters, setFilterValue, filteredData, selectOptionsMap } =
    useTableFilter(tableBody, filterConfig);

  // console.log('filteredData ===>', filteredData);
  console.log('filters ====>', filters);
  // console.log('selectOptionsMap ===>', selectOptionsMap);
  // console.log('tableBody ===>', tableBody);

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
    setSelectedData(filteredData?.filter(({ id: itemId }) => itemId === id)[0]);
  };

  const handleDelete = (id) => {
    setId(id);
    setSelectedData(filteredData?.filter(({ id: itemId }) => itemId === id)[0]);
    setDeleteOpen(true);
  };

  const onDeleteConfirm = async () => {
    const res = await handleAddress({
      ...selectedData,
      selectedID: id,
      isDeleted: 1
    });
    if (res?.Status === 1) {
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
      className={`${filteredData?.length > 0 ? 'text-gray-600 px-4 py-3  border-2 font-semibold' : 'hidden'} `}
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
      <TableFilter
        filtersConfig={filterConfig}
        filters={filters}
        setFilterValue={setFilterValue}
        selectOptionsMap={selectOptionsMap}
      />
      <Suspense>
        <AddressTable
          tableBody={filteredData}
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
