'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  HiOutlineHome,
  HiOutlineLogin,
  HiOutlineViewGrid,
  HiOutlineViewList
} from 'react-icons/hi';
import LoginDrawer from '../../auth/LoginDrawer';
import CategoryDrawer from '../../category/CategoryDrawer';
import FooterManuItem from './footerMobile/FooterManuItem';

const FooterMobile = () => {
  const router = useRouter();
  const [loginOpen, setLoginOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const menuItems = [
    {
      id: 1,
      title: 'فروشگاه',
      icon: <HiOutlineHome size={24} />
    },
    {
      id: 2,
      title: 'گروه',
      icon: <HiOutlineViewGrid size={24} />
    },
    {
      id: 3,
      title: 'دسته بندی',
      icon: <HiOutlineViewList size={24} />
    },
    {
      id: 4,
      title: 'ورود',
      icon: <HiOutlineLogin size={24} />
    }
  ];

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
      document.body.style.paddingBottom = '0px'; // Reset padding on unmount
    };
  }, []);

  // useEffect(() => {
  //   if (open !== '') {
  //     document.body.classList.add('overflow-hidden');
  //   } else {
  //     document.body.classList.remove('overflow-hidden');
  //   }
  //   return () => {
  //     document.body.classList.remove('overflow-hidden');
  //   };
  // }, [open]);

  useEffect(() => {
    if (loginOpen !== '') {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [loginOpen]);

  const handleClose = () => {
    console.log('handleClose is work');
    setLoginOpen(false)
  }

  return (
    <div className="sm:hidden fixed z-50 w-screen">
      <div className="h-14 bg-gray-900 flex items-center justify-center gap-1 px-2 fixed right-0 left-0 bottom-0">
        {menuItems.map((item) => (
          <FooterManuItem
            key={item.id}
            title={item.title}
            icon={item.icon}
            onClick={() => {
              if (item.id === 1) {
                router.push(item.link);
              }
              if (item.id === 2) {
                router.push(item.link);
              }
              if (item.id === 3) {
                setCategoryOpen(true);
              }
              if (item.id === 4) {
                setLoginOpen(true);
              }
            }}
          />
        ))}
      </div>
      <CategoryDrawer open={categoryOpen} handleClose={() => setCategoryOpen(false)} />
      <LoginDrawer open={loginOpen} handleClose={handleClose} />
    </div>
  );
};

export default FooterMobile;
