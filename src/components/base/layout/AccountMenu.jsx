// components/layout/AccountMenu.jsx
import Link from 'next/link';
import Image from 'next/image';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { HiChevronDown } from 'react-icons/hi';

const userNavigation = [
  { name: 'حساب کاربری', href: '/dashboard/account' },
  { name: 'خروج', href: '#' }
];

export default function AccountMenu({ handleLogout }) {
  return (
    <Menu as="div" className="relative">
      <MenuButton className="-m-1.5 flex items-center gap-2 p-1.5">
        <Image
          alt="user"
          width={50}
          height={50}
          src="/images/user/user.png"
          className="h-8 w-8 rounded-full bg-gray-50"
        />
        <span className="hidden lg:flex lg:items-center gap-2">
          <span className="text-sm font-semibold leading-6 text-gray-900">
            علیرضا باباِیی
          </span>
          <HiChevronDown className="h-5 w-5 text-gray-900" />
        </span>
      </MenuButton>
      <MenuItems className="absolute left-2 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
        {userNavigation.map((item, index) => (
          <MenuItem key={index}>
            {item.name === 'خروج' ? (
              <button
                onClick={handleLogout}
                className="block px-3 py-1 text-sm leading-6 text-red-500 hover:bg-gray-50 w-full text-right"
              >
                {item.name}
              </button>
            ) : (
              <Link
                href={item.href}
                className="block px-3 py-1 text-sm leading-6 text-gray-500 hover:bg-gray-50"
              >
                {item.name}
              </Link>
            )}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
