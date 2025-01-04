'use client';
import { getAddress } from '@/api/endpoint';
import AddressTable from '@/components/pages/addresses/AddressTable';
import RegisterAddressModal from '@/components/pages/addresses/RegisterAddressModal';
import Container from '@/components/pages/layout/container/Container';
import { useBusinessId } from '@/hooks/useBusinessId';
import useFetchOnce from '@/hooks/useFetch';
import { useRouter } from 'next/navigation';
import { useState } from 'react';


export default function Page({ children, title }) {
  const router = useRouter();
  const [open, setOpen] = useState(false)
  const { businessId } = useBusinessId();
  const { data: tableBody } = useFetchOnce(getAddress, { idSelected: null });
  const tableHeader = [
    { id: 1, name: 'عنوان', align: 'text-right' },
    { id: 5, name: 'کد پستی', align: 'text-center' },
    { id: 5, name: 'کشور', align: 'text-center' },
    { id: 5, name: 'استان', align: 'text-center' },
    { id: 4, name: 'شهر', align: 'text-center' },
    { id: 4, name: 'محله', align: 'text-center' },
    { id: 6, name: 'آدرس', align: 'text-center' },
    { id: 8, name: 'عملیات', align: 'pl-8 text-left' }
  ];

  const headerActions = [
    <button
      key="add-product"
      className="bg-primary text-white px-3 py-2 shadow-lg"
      onClick={() => setOpen(true)}
    >
      آدرس جدید
    </button>
  ];

  return (
    <Container title="آدرس ها" headerActions={headerActions}>
      <AddressTable tableBody={tableBody} tableHeader={tableHeader} />
      <RegisterAddressModal open={open} setOpen={setOpen} />
    </Container>
  );
}
