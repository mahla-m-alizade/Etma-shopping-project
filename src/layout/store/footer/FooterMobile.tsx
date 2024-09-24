'use client';
import CategoryDrawer from '@/layout/common/category/drawer/CategoryDrawer';
import {
  HiOutlineHome,
  HiOutlineViewGrid,
  HiOutlineViewList,
  HiOutlineUser 
} from 'react-icons/hi';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import FooterManuItem from './footerMobile/FooterManuItem';

const FooterMobile = () => {
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const router = useRouter();
  useEffect(() => {
    document.body.style.paddingBottom = `100px`;
    return () => {
      document.body.style.paddingBottom = "0px";
    };
  }, []);
  return (
    <div className="h-20 bg-gray-900 lg:hidden flex items-center justify-center gap-1 px-4 fixed right-0 left-0 bottom-0">
      <FooterManuItem
        title="فروشگاه"
        icon={<HiOutlineHome size={24} />}
        onClick={() => {
          router.push('/dashboard');
        }}
      />
      <FooterManuItem
        title="گروه"
        icon={<HiOutlineViewGrid size={24} />}
        onClick={() => {
          router.push('/dashboard');
        }}
      />
      <FooterManuItem
        title="دسته بندی"
        icon={<HiOutlineViewList size={24}/>
        }
        onClick={() => setCategoryModalOpen(true)}
      />
      <FooterManuItem
        title="حساب کاربری"
        icon={<HiOutlineUser size={24} />}
        onClick={() => {
          router.push('/dashboard');
        }}
      />
      <CategoryDrawer
        isOpen={categoryModalOpen}
        handleOpen={() => setCategoryModalOpen(false)}
      />
    </div>
  );
};

export default FooterMobile;
