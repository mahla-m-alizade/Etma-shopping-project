'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  HiOutlineHome,
  HiOutlineLogin,
  HiOutlineViewGrid,
  HiOutlineViewList
} from 'react-icons/hi';
import LoginModal from '../../auth/LoginModal';
import CategoryDrawer from '../../category/CategoryDrawer';
import FooterManuItem from './footerMobile/FooterManuItem';

const FooterMobile = () => {
  const router = useRouter();
  const [open, setOpen] = useState('');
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
      link: 'category'
    },
    {
      id: 4,
      title: 'ورود',
      icon: <HiOutlineLogin size={24} />,
      link: 'login'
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

  useEffect(() => {
    if (open !== '') {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [open]);

  return (
    <div className="sm:hidden fixed">
      <div className="h-20 bg-gray-900 flex items-center justify-center gap-1 px-4 fixed right-0 left-0 bottom-0">
        {menuItems.map((item) => (
          <FooterManuItem
            key={item.id}
            title={item.title}
            icon={item.icon}
            onClick={() => {
              if (item.id === 1) {
                setOpen();
              } else if (item.id === 2) {
                setOpen(true);
              } else {
                router.push(item.link);
              }
            }}
          />
        ))}
      </div>
      <CategoryDrawer
        open={open === 'category'}
        handleOpen={() => setOpen()}
      />
      <LoginModal
        open={open === 'login'}
        setOpen={setOpen}
      />
    </div>
  );
};

export default FooterMobile;
