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
import { Drawer } from '@material-tailwind/react';

const FooterMobile = () => {
  const router = useRouter();
  const menuItems = [
    {
      id: 1,
      title: 'فروشگاه',
      icon: <HiOutlineHome size={24} />,
      link: '/dashboard'
    },
    {
      id: 2,
      title: 'گروه',
      icon: <HiOutlineViewGrid size={24} />,
      link: '/dashboard'
    },
    {
      id: 3,
      title: 'دسته بندی',
      icon: <HiOutlineViewList size={24} />,
      link: ''
    },
    {
      id: 4,
      title: 'حساب کاربری',
      icon: <HiOutlineUser size={24} />,
      link: '/dashboard'
    }
  ];
  const [open, setOpen] = useState(false);

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);
  useEffect(() => {
    document.body.style.paddingBottom = `100px`;
    return () => {
      document.body.style.paddingBottom = '0px';
    };
  }, []);
  return (
   <div className='relative'>
     <div className="h-20 bg-gray-900 lg:hidden flex items-center justify-center gap-1 px-4 fixed right-0 left-0 bottom-0">
       {menuItems.map((item: any) => (
         <FooterManuItem
           key={item.id}
           title={item.title}
           icon={item.icon}
           onClick={() => {
             if (item.link) {
               router.push(item.link);
             } else {
               openDrawer()
             }
           }}
         />
       ))}
     </div>
       <Drawer
         placement="bottom"
         open={open}
         onClose={closeDrawer}
         className={` bg-cyan-800 ${open && '!h-fit !max-h-fit block bottom-20 p-4'} absolote`}
         placeholder={undefined}
         onPointerEnterCapture={undefined}
         onPointerLeaveCapture={undefined}
         children={<CategoryDrawer />}
       />
   </div>
  );
};

export default FooterMobile;
