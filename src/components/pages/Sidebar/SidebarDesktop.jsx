'use client';

import { useEffect, useState } from 'react';
import SidebarNavigationItem from './SidebarNavigationItem';
import SidebarTeamList from './SidebarTeamList';
import SidebarSettings from './SidebarSettings';

export default function SidebarDesktop({ pathname, navigation, teams }) {
  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    setOpenMenus({});
  }, [pathname]);

  return (
    <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col min-h-full">
      <div className="py-10 flex grow flex-col gap-y-4 overflow-y-auto border border-gray-200 px-6 pb-4">
        <nav className="flex flex-1 flex-col mt-6">
          <ul className="flex flex-1 flex-col gap-y-8">
            <li>
              <ul className="-mx-1 space-y-4">
                {navigation.map((item, index) => (
                  <li key={index}>
                    <SidebarNavigationItem
                      item={item}
                      index={index}
                      pathname={pathname}
                      openMenus={openMenus}
                      setOpenMenus={setOpenMenus}
                    />
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <div className="text-xs font-semibold leading-6 text-gray-800">
                پنل‌ها
              </div>
              <SidebarTeamList teams={teams} />
            </li>
            <li className="mt-auto mb-5">
              <SidebarSettings pathname={pathname} />
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
