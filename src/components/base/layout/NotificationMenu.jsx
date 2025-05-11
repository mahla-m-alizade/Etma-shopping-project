// components/layout/NotificationMenu.jsx
import Link from 'next/link';
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react';
import { HiOutlineBell } from 'react-icons/hi';

const userNotifications = [
  { name: 'آیتم اول', href: '#' },
  { name: 'آیتم دوم', href: '#' }
];

export default function NotificationMenu() {
  return (
    <Menu as="div" className="relative">
      <MenuButton className="flex items-center text-gray-400 hover:text-gray-600 p-0">
        <HiOutlineBell className="h-6 w-6" />
      </MenuButton>
      <MenuItems className="absolute left-2 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 shadow-lg ring-1 ring-gray-900/5 focus:outline-none">
        {userNotifications.map((item, index) => (
          <MenuItem key={index}>
            <Link
              href={item.href}
              className="block px-3 py-1 text-sm leading-6 text-gray-500 hover:bg-gray-50"
            >
              {item.name}
            </Link>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
