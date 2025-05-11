'use client';

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  TransitionChild
} from '@headlessui/react';
import { HiOutlineX } from 'react-icons/hi';
import SidebarNavigationItem from './SidebarNavigationItem';
import SidebarTeamList from './SidebarTeamList';
import SidebarSettings from './SidebarSettings';
import { useEffect, useState } from 'react';

export default function SidebarMobile({
  sidebarOpen,
  setSidebarOpen,
  pathname,
  navigation,
  teams
}) {
  const [openMenus, setOpenMenus] = useState({});
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  return (
    <Dialog
      open={sidebarOpen}
      onClose={setSidebarOpen}
      className="relative z-50 lg:hidden"
    >
      <DialogBackdrop className="fixed inset-0 bg-gray-900/80" />
      <div className="fixed inset-0 flex">
        <DialogPanel className="relative flex w-full max-w-md transform transition duration-300 ease-in-out">
          <TransitionChild>
            <div className="absolute left-0 top-0 flex w-16 justify-center pt-5">
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="-m-2.5 p-2.5"
              >
                <HiOutlineX className="h-6 w-6 text-primary" />
              </button>
            </div>
          </TransitionChild>
          <div className="flex flex-col grow gap-y-5 overflow-y-auto bg-gray-50  px-6 pb-4">
            <nav className="flex flex-1 flex-col mt-20">
              <ul className="flex flex-1 flex-col gap-y-6">
                <li>
                  <ul className="-mx-2 space-y-4">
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
                  <div className="text-xs font-semibold leading-6 text-gray-400">
                    پنل ها
                  </div>
                  <SidebarTeamList teams={teams} />
                </li>
                <li className="mt-auto mb-4">
                  <SidebarSettings pathname={pathname} />
                </li>
              </ul>
            </nav>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
