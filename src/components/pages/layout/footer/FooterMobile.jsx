// 'use client';
// import { useRouter } from 'next/navigation';
// import { useEffect, useState } from 'react';
// import {
//   HiOutlineHome,
//   HiOutlineLogin,
//   HiOutlineViewGrid,
//   HiOutlineViewList
// } from 'react-icons/hi';
// import LoginDrawer from '../../auth/LoginDrawer';
// import CategoryDrawer from '../../category/CategoryDrawer';
// import FooterManuItem from './footerMobile/FooterManuItem';
// import { useAuth } from '@/context/authContext';
// import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
// import Link from 'next/link';
// import Image from 'next/image';

// const FooterMobile = () => {

//   const router = useRouter();
//   const [loginOpen, setLoginOpen] = useState(false);
//   const [openMenu, setOpenMenu] = useState(false);
//   const [categoryOpen, setCategoryOpen] = useState(false);
//   const { isLoggedIn, handleLogout } = useAuth();


//   const AccountLogin = () => {
//     return (
//       {
//         isLoggedIn?(
//         <div className = "flex flex-row cursor-pointer truncate rounded h-auto" >
//             <Menu open={openMenu} handler={setOpenMenu} placement="bottom">
//               <MenuHandler>
//                 <div>
//                   <Image
//                     alt=""
//                     width={50}
//                     height={50}
//                     src="/images/user/user.png"
//                     className="h-8 w-8 rounded-full bg-gray-50"
//                   />
//                 </div>
//               </MenuHandler>
//               <MenuList className="min-h-24 min-w-[200px] shadow-xl !top-[97px]">
//                 <div className="w-full px-4 focus-visible:outline-none">
//                   <div className="flex w-full align-center justify-start gap-2 flex-col text-gray-600">
//                     <Link href={`/dashboard`}>
//                       <p className="max-h-4 mt-2">حساب کاربری</p>
//                     </Link>
//                     <Link href="#">
//                       <p
//                         className="max-h-4 mt-2"
//                         onClick={() => {
//                           handleLogout()
//                         }}
//                       >
//                         خروج
//                       </p>
//                     </Link>
//                   </div>
//                 </div>
//               </MenuList>
//             </Menu>
//         </div >
//       ) : (
//   <div className="h-full flex items-center">
//     <Button
//       variant="text"
//       className="border-2 border-white w-16 font-bold h-10 text-white p-0"
//       onClick={() => setOpen(true)}
//     >
//       ورود
//     </Button>
//   </div>
// )}
//   }

// const menuItems = [
//   {
//     id: 1,
//     title: 'فروشگاه',
//     icon: <HiOutlineHome size={24} />
//   },
//   {
//     id: 2,
//     title: 'گروه',
//     icon: <HiOutlineViewGrid size={24} />
//   },
//   {
//     id: 3,
//     title: 'دسته بندی',
//     icon: <HiOutlineViewList size={24} />
//   },
//   {
//     id: 4,
//     title: `${isLoggedIn ? "حساب کاربری" : "ورود"}`,
//     icon: isLoggedIn ? AccountLogin : <HiOutlineLogin size={24} />
//   }
// ];

// useEffect(() => {
//   const handleResize = () => {
//     if (window.innerWidth < 640) {
//       document.body.style.paddingBottom = `100px`;
//     } else {
//       document.body.style.paddingBottom = '0px';
//     }
//   };

//   handleResize();
//   window.addEventListener('resize', handleResize);

//   return () => {
//     window.removeEventListener('resize', handleResize);
//     document.body.style.paddingBottom = '0px'; // Reset padding on unmount
//   };
// }, []);


// useEffect(() => {
//   if (loginOpen !== '') {
//     document.body.classList.add('overflow-hidden');
//   } else {
//     document.body.classList.remove('overflow-hidden');
//   }
//   return () => {
//     document.body.classList.remove('overflow-hidden');
//   };
// }, [loginOpen]);


// const handleClose = () => {
//   setLoginOpen(false)
// }


// return (
//   <div className="sm:hidden fixed z-50 w-screen">
//     <div className="h-14 bg-gray-900 flex items-center justify-center gap-1 px-2 fixed right-0 left-0 bottom-0">
//       {menuItems.map((item) => (
//         <FooterManuItem
//           key={item.id}
//           title={item.title}
//           icon={item.icon}
//           onClick={() => {
//             if (item.id === 1) {
//               router.push(item.link);
//             }
//             if (item.id === 2) {
//               router.push(item.link);
//             }
//             if (item.id === 3) {
//               setCategoryOpen(true);
//             }
//             if (item.id === 4) {
//               isLoggedIn ? 
//                   :
//                 setLoginOpen(true);
//             }
//           }}
//         />
//       ))}
//     </div>
//     <CategoryDrawer open={categoryOpen} handleClose={() => setCategoryOpen(false)} />
//     <LoginDrawer open={loginOpen} handleClose={handleClose} />
//   </div>
// );
// };

// export default FooterMobile;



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
import { useAuth } from '@/context/authContext';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@material-tailwind/react";

const FooterMobile = () => {
  const router = useRouter();
  const [loginOpen, setLoginOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const { isLoggedIn, handleLogout } = useAuth();

  const AccountLogin = () => (
    <div className="flex flex-row cursor-pointer truncate rounded h-auto">
      <Menu open={openMenu} handler={setOpenMenu} placement="top">
        <MenuHandler>
          <div>
            <Image
              alt="User Avatar"
              width={50}
              height={50}
              src="/images/user/user.png"
              className="h-6 w-6 rounded-full bg-gray-50"
            />
          </div>
        </MenuHandler>
        <MenuList className="min-h-24 min-w-[200px] shadow-xl  ml-5  z-50">
          <div className="w-full px-4 focus-visible:outline-none">
            <div className="flex w-full items-center justify-start gap-2 flex-col text-gray-600">
              <Link href="/dashboard" className="max-h-4 mt-2 text-gray-900">
                حساب کاربری
              </Link>
              <button
                className="max-h-4 mt-2 text-left"
                onClick={handleLogout}
              >
                خروج
              </button>
            </div>
          </div>
        </MenuList>
      </Menu>

    </div>
  );

  const menuItems = [
    {
      id: 1,
      title: 'فروشگاه',
      icon: <HiOutlineHome size={24} />,
      link: '/'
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
      link: '/category'
    },
    {
      id: 4,
      title: isLoggedIn ? 'حساب کاربری' : 'ورود',
      icon: isLoggedIn ? <AccountLogin /> : <HiOutlineLogin size={24} />
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      document.body.style.paddingBottom = window.innerWidth < 640 ? '100px' : '0px';
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.body.style.paddingBottom = '0px';
    };
  }, []);

  useEffect(() => {
    if (loginOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [loginOpen]);


  const handleClose = () => {
    setLoginOpen(false);
  };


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
                isLoggedIn ? setOpenMenu(!openMenu) : setLoginOpen(true);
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
