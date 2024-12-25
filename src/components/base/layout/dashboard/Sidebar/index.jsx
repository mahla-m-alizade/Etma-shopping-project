'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import SidebarLinkGroup from './SidebarLinkGroup';

const Sidebar = ({ sidebarOpen, handleIsDrawerOpen }) => {
  const pathname = usePathname();
  const trigger = useRef(null);
  const sidebar = useRef(null);
  const [sidebarExpanded, setSidebarExpanded] = useState();

  useEffect(() => {
    const storedSidebarExpanded = localStorage?.getItem('sidebar-expanded');
    setSidebarExpanded(
      storedSidebarExpanded === null ? false : storedSidebarExpanded === 'true'
    );
  });

  const manuItems = [
    {
      title: 'پنل کاربری',
      items: [
        {
          title: 'سفارشات',
          target: 'dashboard/orders'
        },
        {
          title: 'کیف پول',
          target: 'dashboard/credit'
        },
        {
          title: 'آدرس ها',
          target: 'dashboard/address'
        },
        {
          title: 'تنظیمات',
          target: 'dashboard/setting'
        }
      ]
    },
    {
      title: 'پنل مدیر',
      items: [
        {
          title: 'محصولات',
          target: 'dashboard/products'
        },
        {
          title: 'تنظیمات سامانه',
          target: 'dashboard/setting-panel'
        },
        {
          title: 'محدود های عرضه',
          target: 'dashboard/setting'
        }
      ]
    }
  ];

  // close on click outside
  useEffect(() => {
    const clickHandler = ({ target }) => {
      if (!sidebar.current || !trigger.current) return;
      if (
        !sidebarOpen ||
        sidebar.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      handleIsDrawerOpen(false);
    };
    document.addEventListener('click', clickHandler);
    return () => document.removeEventListener('click', clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = ({ keyCode }) => {
      if (!sidebarOpen || keyCode !== 27) return;
      handleIsDrawerOpen(false);
    };
    document.addEventListener('keydown', keyHandler);
    return () => document.removeEventListener('keydown', keyHandler);
  });

  useEffect(() => {
    localStorage?.setItem('sidebar-expanded', sidebarExpanded.toString());
    if (sidebarExpanded) {
      document.querySelector('body')?.classList.add('sidebar-expanded');
    } else {
      document.querySelector('body')?.classList.remove('sidebar-expanded');
    }
  }, [sidebarExpanded]);

  return (
    <div
      ref={sidebar}
      className={`absolute left-0 top-0 z-[9999] flex h-screen w-52 flex-col overflow-y-hidden bg-gray-700 duration-300 ease-linear dark:bg-box dark md:static translate-x-0 md:min-w-72 max-md:w- px-5 pt-24 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <button
        ref={trigger}
        onClick={() => handleIsDrawerOpen(false)}
        aria-controls="sidebar"
        aria-expanded={sidebarOpen}
        className="md:hidden flex justify-end m-2"
      >
        <IoClose size={30} />
      </button>
      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        <nav className="mt-5 py-1 px-2">
          <div className="h-24 w-24">
            <Image
              src="/images/logo/logo.png"
              alt="Logo"
              width={50}
              height={50}
              className="w-[150px] h-auto"
            />
            <h1 className="text-black text-center text-blue-1 md:text-4xl pt-10 md:pt-4 font-bold text-xl md:mb-10 mb-10">
              پنل کاربری اتما
            </h1>
          </div>
          <div className="flex flex-col gap-4">
            {manuItems.map(({ title, items }) => (
              <div key={title}>
                <h3 className="mb-4 ml-2 py-1 px-2 font-semibold text-base bg-gray-600">
                  {title}
                </h3>
                {items.map(({ title, target }) => (
                  <ul className="mb-1 flex flex-col gap-1" key={title}>
                    <SidebarLinkGroup
                      activeCondition={
                        pathname === '/ui' || pathname.includes('ui')
                      }
                    >
                      {(handleClick, open) => {
                        return (
                          <React.Fragment>
                            <Link
                              href={target}
                              className={`group relative flex items-center gap-2.5 rounded-sm px-4 py-2 font-medium text-sm duration-300 ease-in-out hover:bg-gray text-white ${
                                (pathname === '/ui' ||
                                  pathname.includes('ui')) &&
                                'bg-graydark dark:bg-meta-4'
                              }`}
                              replace
                            >
                              {title}
                            </Link>
                          </React.Fragment>
                        );
                      }}
                    </SidebarLinkGroup>
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
