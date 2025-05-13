'use client';

import { lazy, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/authContext';
import Sidebar from '@/components/base/layout/Sidebar';
import Topbar from '@/components/base/layout/Topbar';
const ModalSearchDesktop = lazy(
  () => import('@/components/base/modal/ModalSearchDesktop')
);

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { handleLogout } = useAuth();

  return (
    <div className="h-full inset-y-0 left-0">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        pathname={pathname}
      />

      <div className="lg:pr-72 h-full">
        <Topbar
          setSidebarOpen={setSidebarOpen}
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          open={open}
          setOpen={setOpen}
          handleLogout={handleLogout}
        />

        <main className="py-5 h-[calc(100%-4rem)]">
          <div className="mx-auto max-w-full px-2 sm:px-2 lg:px-8 h-full">
            {children}
          </div>
        </main>
      </div>

      <ModalSearchDesktop
        open={open}
        handleOpen={setOpen}
        value={searchValue}
        onChange={setSearchValue}
      />
    </div>
  );
}
