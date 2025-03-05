"use client";

import EditModal from '@/components/base/modal/EditModal';
import Container from '@/components/pages/layout/container/Container';
import { useState } from 'react';

export default function Page() {

  const [editOpen, setEditOpen] = useState(false);



  const handleEdit = () => {
    setEditOpen(true);
  };




  const headerActions = [
    <button
      key="Profile"
      // className={`${data?.length > 0 ? 'bg-primary text-white px-3 py-2 shadow-lg text-xs sm:text-base' : 'hidden'} `}
      className="bg-primary text-white px-3 py-2 shadow-lg text-xs sm:text-base"
      onClick={handleEdit}
    >
      ویرایش تنظیمات
    </button>
  ];

  return (
    <Container title="تنظیمات" headerActions={headerActions}>
      <div className="p-1 h-full w-full">
        جزییات تنظیمات
      </div>
      <EditModal title="پروفایل" open={editOpen} setOpen={setEditOpen}>
        <div className="w-12/12">
          تنظیمات ویرایش
        </div>
      </EditModal>
    </Container>
  );
}
