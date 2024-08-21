'use client';
import CategoryDrawer from '@/components/category/drawer/CategoryDrawer';
import {
  HomeIcon,
  UserIcon,
  ViewGridIcon,
  ViewListIcon,
} from '@heroicons/react/outline';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import FooterManuItem from './footerMobile/FooterManuItem';

const FooterMobile = () => {
  const [categoryModalOpen, setCategoryModalOpen] = useState(true);
  const router = useRouter();

  return (
    <div className="h-20 bg-gray-900 lg:hidden flex items-center justify-center gap-1 px-4 sticky">
      <FooterManuItem
        title="فروشگاه"
        icon={<HomeIcon />}
        onClick={() => {
          router.push('/dashboard');
        }}
      />
      <FooterManuItem
        title="گروه"
        icon={<ViewGridIcon />}
        onClick={() => {
          router.push('/dashboard');
        }}
      />
      <FooterManuItem
        title="دسته بندی"
        icon={<ViewListIcon />}
        onClick={() => setCategoryModalOpen(true)}
      />
      <FooterManuItem
        title="حساب کاربری"
        icon={<UserIcon />}
        onClick={() => {
          router.push('/dashboard');
        }}
      />
      <CategoryDrawer
        isOpen={categoryModalOpen}
        handleModalOpen={() => setCategoryModalOpen(false)}
      />
    </div>
  );
};

export default FooterMobile;
