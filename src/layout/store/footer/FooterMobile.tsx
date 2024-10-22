'use client';
import CategoryDrawer from '@/layout/common/category/drawer/CategoryDrawer';
import {
  HiOutlineHome,
  HiOutlineViewGrid,
  HiOutlineViewList,
  HiOutlineUser,
  HiOutlineLogin
} from 'react-icons/hi';
import LoginModal from '@/components/modal/LoginModal';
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
      link: '/category'
    },
    {
      id: 3,
      title: 'دسته بندی',
      icon: <HiOutlineViewList size={24} />,
      link: ''
    },
    {
      id: 4,
      title: 'ورود',
      icon: <HiOutlineLogin size={24} />,
      link: ''
    }
  ];
  const [open, setOpen] = useState(false);

  const openDrawer = () => setOpen(true);
  const closeDrawer = () => setOpen(false);
  const [isOpen, handleOpen] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        document.body.style.paddingBottom = `100px`;
      } else {
        document.body.style.paddingBottom = '0px';
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.body.style.paddingBottom = '0px'; // حذف padding در unmount
    };
  }, []);
  useEffect(() => {
    if (open) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);
  return (
    <div className="sm:hidden">
      <div className="h-20 bg-gray-900 flex items-center justify-center gap-1 px-4 fixed right-0 left-0 bottom-0">
        {menuItems.map((item: any) => (
          <FooterManuItem
            key={item.id}
            title={item.title}
            icon={item.icon}
            onClick={() => {
              if (item.id === 3) {
                openDrawer();
              } else if (item.id === 4) {
                handleOpen(true);
              } else {
                router.push(item.link);
              }
            }}
          />
        ))}
      </div>
      <Drawer
        placement="bottom"
        open={open}
        onClose={closeDrawer}
        className={` bg-white fixed ${open && '!h-fit !max-h-fit block bottom-20 p-4 rounded-t-xl shadow-lg'} absolote`}
        placeholder={undefined}
        onPointerEnterCapture={undefined}
        onPointerLeaveCapture={undefined}
        children={<CategoryDrawer />}
        overlayProps={{
          className: 'custom-height'
        }}
      />
      <LoginModal
        isOpen={isOpen}
        handleOpen={(value: boolean | ((prevState: boolean) => boolean)) =>
          handleOpen(value)
        }
      />
    </div>
  );
};

export default FooterMobile;
