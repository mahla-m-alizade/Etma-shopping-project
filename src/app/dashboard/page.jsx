'use client';
import Link from 'next/link';
import { FaCircleUser } from 'react-icons/fa6';
import { IoCloseCircleSharp, IoSettingsOutline } from 'react-icons/io5';
import { MdSupportAgent } from 'react-icons/md';
import { RxDashboard } from 'react-icons/rx';

const Dashboard = () => {
  const dashboardShortcut = [
    {
      id: 1,
      link: '#',
      icon: (
        <FaCircleUser className="w-4 h-4 me-2 text-gray-500 dark:text-gray-400" />
      ),
      title: 'Profile',
      disabled: false
    },
    {
      id: 2,
      link: '#',
      icon: (
        <RxDashboard className="w-4 h-4 me-2 text-gray-500 dark:text-gray-400" />
      ),
      title: 'Dashboard',
      disabled: false
    },
    {
      id: 3,
      link: '#',
      icon: (
        <IoSettingsOutline className="w-4 h-4 me-2 text-gray-500 dark:text-gray-400" />
      ),
      title: 'Setting',
      disabled: false
    },
    {
      id: 4,
      link: '#',
      icon: (
        <MdSupportAgent className="w-4 h-4 me-2 text-gray-500 dark:text-gray-400" />
      ),
      title: 'Contact',
      disabled: false
    },
    {
      id: 5,
      link: '#',
      icon: (
        <IoCloseCircleSharp className="w-4 h-4 me-2 text-gray-400 dark:text-gray-400" />
      ),
      title: 'Disabled',
      disabled: true
    }
  ];

  return (
    <div className="md:flex">
      <ul className="flex-column space-y space-y-4 text-sm font-medium text-gray-500 dark:text-gray-400 md:me-4 mb-4 md:mb-0">
        {dashboardShortcut.map((item) => (
          <li key={item.id}>
            <Link
              href={item.link}
              className={`inline-flex items-center px-4 py-3 rounded-lg ${
                !item.disabled && 'hover:text-gray-900 hover:bg-gray-100'
              }  bg-gray-50  w-full dark:bg-gray-800 dark:hover:bg-gray-700 dark:hover:text-white ${
                item.disabled && 'text-gray-400 cursor-not-allowed'
              }`}
              aria-current="page"
            >
              {item.icon}
              {item.title}
            </Link>
          </li>
        ))}
      </ul>

      <div className="p-6 bg-gray-50 text-medium text-gray-500 dark:text-gray-400 dark:bg-gray-800 rounded-lg w-full">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Profile Tab
        </h3>
        <p className="mb-2">
          This is some placeholder content the Profile tab associated content,
          clicking another tab will toggle the visibility of this one for the
          next.
        </p>
        <p>
          The tab JavaScript swaps classes to control the content visibility and
          styling.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
