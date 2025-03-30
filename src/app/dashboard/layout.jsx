'use client';

import SidebarDesktop from '@/components/pages/layout/Sidebar/SidebarDesktop';
import { useAuth } from '@/context/authContext';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { BsBoxes } from 'react-icons/bs';
import { FaMapMarkerAlt } from 'react-icons/fa';
import {
  HiChevronDown,
  HiOutlineBell,
  HiOutlineHome,
  HiOutlineMap,
  HiOutlineMenuAlt3,
  HiOutlineTag,
  HiOutlineUser,
  HiOutlineViewBoards
} from 'react-icons/hi';
import { HiMagnifyingGlass } from 'react-icons/hi2';

const navigation = [
  {
    name: 'پیشخوان',
    href: '/dashboard',
    icon: HiOutlineHome
  },
  {
    name: 'مدیریت تصاویر',
    href: '',
    icon: HiOutlineViewBoards,
    subMenu: [
      {
        name: 'گروه',
        href: '/dashboard/document/groups',
        icon: HiOutlineTag
      },
      {
        name: 'نوع',
        href: '/dashboard/document/types',
        icon: HiOutlineTag
      },
      {
        name: 'روابط',
        href: '/dashboard/document/relations',
        icon: HiOutlineTag
      }
    ]
  },
  {
    name: 'محصولات',
    href: '/dashboard/products',
    icon: BsBoxes
  },
  {
    name: 'آدرس ها',
    href: '/dashboard/address',
    icon: FaMapMarkerAlt
  },
  {
    name: 'محدوه های عرضه',
    href: '/dashboard/supplyRange',
    icon: HiOutlineMap
  },
  {
    name: 'اطلاعات کاربری',
    href: '/dashboard/profile',
    icon: HiOutlineUser
  }
];
const teams = [
  { id: 1, name: 'فروشگاه', href: '/', initial: 'ف', current: false }
];
const userNavigation = [
  { name: 'پروفایل', href: '/dashboard/profile' },
  { name: 'خروج', href: '#' }
];

const userNotifications = [
  { name: 'آیتم اول', href: '#' },
  { name: 'آیتم دوم', href: '#' }
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Layout({ children }) {
  const { isLoggedIn, handleLogout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthChecked, setIsAuthChecked] = useState(false);

  // useEffect(() => {
  //   if (isLoggedIn === undefined || isLoggedIn === null) {
  //     setIsAuthChecked(false);
  //   } else {
  //     setIsAuthChecked(true);
  //     if (!isLoggedIn) {
  //       router.push('/inaccessibility');
  //     }
  //   }

  //   if (isLoggedIn) {
  //     router.push('/dashboard');
  //   }
  // }, [isLoggedIn, router]);

  // if (!isAuthChecked)
  //   return (
  //     <h3 className="flex h-full justify-center items-center">
  //       در حال بررسی اطلاعات ...
  //     </h3>
  //   );

  // if (isAuthChecked && !isLoggedIn)
  //   return (
  //     <h3 className="flex h-full justify-center items-center">
  //       در حال بررسی اطلاعات ...
  //     </h3>
  //   );

  const LogoutHandle = () => {
    router.push('/');
    handleLogout();
  };

  return (
    <div className=" h-full inset-y-0 left-0">
      <SidebarDesktop
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        pathname={pathname}
        navigation={navigation}
        teams={teams}
      />
      <div className="lg:pr-72 h-full">
        <div className="sticky top-0 z-40 lg:mx-auto lg:px-8">
          <div className="flex h-16 items-center gap-x-4 border-b border-gray-300 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-0 lg:shadow-none">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
            >
              <span className="sr-only">Open sidebar</span>
              <HiOutlineMenuAlt3 aria-hidden="true" className="h-6 w-6" />
            </button>

            {/* Separator */}
            {/* <div
              aria-hidden="true"
              className="h-6 w-1/12 bg-gray-200 lg:hidden"
            /> */}
            <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
              <div className="w-3/12 ml-auto flex align-middle">
                <form
                  action="#"
                  method="GET"
                  className="relative flex flex-1 border-1 border-gray-500"
                >
                  <label htmlFor="search-field" className="sr-only">
                    جستجو
                  </label>
                  <HiMagnifyingGlass
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 h-full w-5 text-gray-500"
                  />
                  <input
                    id="search-field"
                    name="search"
                    type="search"
                    placeholder="جستجوی صفحه مورد نظر..."
                    className="block h-full w-full border-0 py-0 pl-8 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm"
                  />
                </form>
              </div>
              <div className="flex items-center gap-x-4 lg:gap-x-6">
                {/* Notifaction dropdown */}
                <Menu as="div" className="relative">
                  <MenuButton className="flex items-center text-gray-400 hover:text-gray-600 p-0">
                    <HiOutlineBell aria-hidden="true" className="h-6 w-6" />
                  </MenuButton>
                  <MenuItems
                    transition
                    className="absolute left-2 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                  >
                    {userNotifications.map((item, index) => (
                      <MenuItem key={index}>
                        <Link
                          href={item.href}
                          className="block px-3 py-1 text-sm leading-6 text-gray-500 data-[focus]:bg-gray-50"
                        >
                          {item.name}
                        </Link>
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>

                {/* Separator */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200"
                />

                {/* Profile dropdown */}
                <Menu as="div" className="relative">
                  <MenuButton className="-m-1.5 flex items-center gap-2 p-1.5">
                    <Image
                      alt=""
                      width={50}
                      height={50}
                      src="/images/user/user.png"
                      className="h-8 w-8 rounded-full bg-gray-50"
                    />
                    <span className="hidden lg:flex lg:items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="text-sm font-semibold leading-6 text-gray-900"
                      >
                        علیرضا باباِیی
                      </span>
                      <HiChevronDown
                        aria-hidden="true"
                        className=" h-5 w-5 text-gray-900"
                      />
                    </span>
                  </MenuButton>
                  <MenuItems
                    transition
                    className="absolute left-2 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                  >
                    {userNavigation.map((item, index) => (
                      <MenuItem key={index}>
                        {item.name === 'خروج' ? (
                          <button
                            onClick={LogoutHandle}
                            className="block px-3 py-1 text-sm leading-6 text-red-500 data-[focus]:bg-gray-50"
                          >
                            {item.name}
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            className="block px-3 py-1 text-sm leading-6 text-gray-500 data-[focus]:bg-gray-50"
                          >
                            {item.name}
                          </Link>
                        )}
                      </MenuItem>
                    ))}
                  </MenuItems>
                </Menu>
              </div>
            </div>
          </div>
        </div>
        <main className="py-5 h-[calc(100%-4rem)]">
          <div className="mx-auto max-w-full px-2 sm:px-2 lg:px-8 h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
