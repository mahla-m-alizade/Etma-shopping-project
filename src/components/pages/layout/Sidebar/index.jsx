'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useRef, useState } from 'react';
import SidebarLinkGroup from './SidebarLinkGroup';

const Sidebar = ({ sidebarOpen, handleIsDrawerOpen }) => {
  const pathname = usePathname();
  const trigger = useRef(null);
  const sidebar = useRef(null);
  const [sidebarExpanded, setSidebarExpanded] = useState();
  const manuItems = [
    {
      title: 'محصولات',
      target: '/dashboard/products'
    },
    {
      title: 'آدرس ها',
      target: 'dashboard/setting-panel'
    },
    {
      title: 'محدود های عرضه',
      target: '/dashboard/supplyRange'
    }
  ];

  return (
    <Drawer>
      {items.map(({ title, target }) => (
        <ul className="mb-1 flex flex-col gap-1" key={title}>
          <SidebarLinkGroup
            activeCondition={pathname === '/ui' || pathname.includes('ui')}
          >
            {(handleClick, _) => {
              return (
                <React.Fragment>
                  <Link
                    href={target}
                    className={`group relative flex items-center gap-2.5 rounded-sm px-4 py-2 font-medium text-sm duration-300 ease-in-out hover:bg-gray text-white ${
                      (pathname === '/ui' || pathname.includes('ui')) &&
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
    </Drawer>
  );
};

export default Sidebar;
