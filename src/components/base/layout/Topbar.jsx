// components/layout/Topbar.jsx
import Link from 'next/link';
import Image from 'next/image';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import {
  HiOutlineBell,
  HiChevronDown,
  HiOutlineMenuAlt3
} from 'react-icons/hi';
import SearchBar from './SearchBar';
import AccountMenu from './AccountMenu';
import NotificationMenu from './NotificationMenu';

const userNotifications = [
  { name: 'آیتم اول', href: '#' },
  { name: 'آیتم دوم', href: '#' }
];

export default function Topbar({
  setSidebarOpen,
  searchValue,
  setSearchValue,
  open,
  setOpen,
  handleLogout
}) {
  return (
    <div className="sticky top-0 z-40 lg:mx-auto lg:px-8">
      <div className="flex h-16 items-center gap-x-4 border-b border-gray-300 bg-white px-4 shadow-sm sm:gap-x-6 sm:px-6 lg:px-0 lg:shadow-none">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="-m-2.5 p-2.5 text-gray-400 lg:hidden"
        >
          <span className="sr-only">Open sidebar</span>
          <HiOutlineMenuAlt3 className="h-6 w-6" />
        </button>

        <div className="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
          <SearchBar
            open={open}
            setOpen={setOpen}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />

          <div className="flex items-center gap-x-4 lg:gap-x-6">
            <NotificationMenu />

            <div className="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-200" />

            <AccountMenu handleLogout={handleLogout} />
          </div>
        </div>
      </div>
    </div>
  );
}
