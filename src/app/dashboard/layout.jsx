'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  TransitionChild
} from '@headlessui/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BsBoxes } from 'react-icons/bs';
import { FaMapMarkerAlt } from 'react-icons/fa';
import {
  HiChevronDown,
  HiOutlineBell,
  HiOutlineCog,
  HiOutlineHome,
  HiOutlineMap,
  HiOutlineMenuAlt3,
  HiOutlineUser,
  HiOutlineX
} from 'react-icons/hi';
import { HiMagnifyingGlass } from 'react-icons/hi2';

const navigation = [
  {
    name: 'پیشخوان',
    href: '/dashboard',
    icon: HiOutlineHome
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

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <div className=" h-full inset-y-0 left-0">
      <Dialog
        open={sidebarOpen}
        onClose={setSidebarOpen}
        className="relative z-50 lg:hidden inset-y-0 left-0 "
      >
        <DialogBackdrop
          transition
          className="fixed inset-0  inset-y-0 left-0   bg-gray-900/80 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
        />
        <div className="fixed  inset-0 flex inset-y-0 left-0">
          <DialogPanel
            transition
            className="relative flex w-full max-w-md flex-1 transform transition duration-300 ease-in-out data-[closed]:-translate-x-full"
          >
            <TransitionChild>
              <div className="absolute left-0 top-0 flex w-16 justify-center pt-5 duration-300 ease-in-out data-[closed]:opacity-0">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="-m-2.5 p-2.5"
                >
                  <HiOutlineX
                    aria-hidden="true"
                    className="h-6 w-6  text-white"
                  />
                </button>
              </div>
            </TransitionChild>
            {/* Sidebar component, swap this element with another sidebar if you like */}
            <div className="flex flex-col grow gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4">
              {/* Logo Section */}
              <div className="flex flex-col gap-y-4 items-center justify-center h-32 shrink-0 pt-8">
                <Image
                  alt="Your Company"
                  width={100}
                  height={100}
                  src="/images/logo/logo.png"
                  className="h-16 w-auto"
                />
                <p className="text-white">سامانه جامع فروشگاهی اتما</p>
              </div>

              {/* Navigation */}
              <nav className="flex flex-1 flex-col">
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  {/* Main Navigation Items */}
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      {navigation.map((item, index) => {
                        const isActive = pathname === item.href;
                        return (
                          <li key={index}>
                            <Link
                              href={item.href}
                              className={classNames(
                                isActive
                                  ? 'bg-gray-50 text-primary'
                                  : 'text-gray-400 hover:text-white',
                                'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                              )}
                            >
                              <item.icon
                                aria-hidden="true"
                                className={classNames(
                                  item.current
                                    ? 'text-primary'
                                    : `text-gray-400 ${isActive ? 'group-hover:text-primary' : ' group-hover:text-white'}`,
                                  'h-6 w-6 shrink-0'
                                )}
                              />
                              {item.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>

                  {/* Team Section */}
                  <li>
                    <div className="text-xs font-semibold leading-6 text-gray-400">
                      تیم ما
                    </div>
                    <ul role="list" className="-mx-2 mt-2 space-y-1">
                      {teams.map((team, index) => (
                        <li key={index}>
                          <Link
                            href={team.href}
                            className={classNames(
                              team.current
                                ? 'bg-gray-50 text-primary'
                                : 'text-gray-400 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                            )}
                          >
                            <span
                              className={classNames(
                                team.current
                                  ? 'border-indigo-600 text-indigo-600'
                                  : 'border-gray-200 text-gray-400 group-hover:border-indigo-600 group-hover:text-indigo-600',
                                'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
                              )}
                            >
                              {team.initial}
                            </span>
                            <span className="truncate">{team.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>

                  {/* Settings */}
                  <li className="mt-auto">
                    <Link
                      href="/dashboard/settings"
                      className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-400 hover:bg-gray-50 hover:text-indigo-600"
                    >
                      <HiOutlineCog
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-indigo-600"
                      />
                      تنظیمات
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
      {/* Static sidebar for desktop */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col min-h-full">
        {/* Sidebar component, swap this element with another sidebar if you like */}
        <div className="py-10 flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-gray-900 px-6 pb-4">
          <div className="flex h-16 flex-col gap-4 text-white shrink-0 items-center justify-center mb-4">
            <Image
              alt="Your Company"
              width={50}
              height={50}
              src="/images/logo/logo.png"
              className="h-16 w-auto"
            />
            <p>سامانه جامع فروشگاهی اتما</p>
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="-mx-2 space-y-1">
                  {navigation.map((item, index) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={index}>
                        <Link
                          href={item.href}
                          className={classNames(
                            isActive
                              ? 'bg-gray-50 text-primary'
                              : 'text-gray-400 hover:text-white',
                            'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                          )}
                        >
                          <item.icon
                            aria-hidden="true"
                            className={classNames(
                              item.current
                                ? 'text-primary'
                                : `text-gray-400 ${isActive ? 'group-hover:text-primary' : ' group-hover:text-white'}`,
                              'h-6 w-6 shrink-0'
                            )}
                          />
                          {item.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
              <li>
                <div className="text-xs font-semibold leading-6 text-gray-400">
                  پنل ها
                </div>
                <ul role="list" className="-mx-2 mt-2 space-y-1">
                  {teams.map((team, index) => (
                    <li key={index}>
                      <Link
                        href={team.href}
                        className={classNames(
                          team.current
                            ? 'bg-gray-50 text-primary'
                            : 'text-gray-400 hover:text-white',
                          'group flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6'
                        )}
                      >
                        <span
                          className={classNames(
                            team.current
                              ? 'border-indigo-600 text-primary'
                              : 'border-gray-200 text-gray-400 group-hover:border-indigo-600 group-hover:text-primary',
                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border bg-white text-[0.625rem] font-medium'
                          )}
                        >
                          {team.initial}
                        </span>
                        <span className="truncate">{team.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li className="mt-auto">
                <Link
                  href="/dashboard/settings"
                  className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-400 hover:text-white"
                >
                  <HiOutlineCog
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 text-gray-400 group-hover:text-white"
                  />
                  تنظیمات
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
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
            <div
              aria-hidden="true"
              className="h-6 w-px bg-gray-200 lg:hidden"
            />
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
                <button
                  type="button"
                  className="-m-2.5 p-2.5 text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">View notifications</span>
                  <HiOutlineBell aria-hidden="true" className="h-6 w-6" />
                </button>

                {/* Separator */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200"
                />

                {/* Profile dropdown */}
                <Menu as="div" className="relative">
                  <MenuButton className="-m-1.5 flex items-center gap-2 p-1.5">
                    <span className="sr-only">Open user menu</span>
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
