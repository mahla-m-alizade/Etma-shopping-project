'use client';
import Header from '@/components/base/layout/dashboard/Header';
import Sidebar from '@/components/base/layout/dashboard/Sidebar/index';
import SidebarDrawer from '@/components/common/drawer/SidebarDrawer';
import { useState } from 'react';
import { HiOutlineMenu } from 'react-icons/hi';
const DefaultLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  return (
    <div className="flex flex-col">
      <Header />
      <HiOutlineMenu
        size={30}
        className="text-black m-4 mb-0 cursor-pointer md:hidden self-end"
        onClick={openDrawer}
      />
      <div className="flex h-screen  min-h-max overflow-x-hidden">
        <div className="max-md:hidden h-full min-h-max">
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </div>
        <SidebarDrawer />
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden bg-gray-100 h-full min-h-max">
          <main className="min-h-full">
            <div className="mx-auto max-w-screen-2xl p-4 md:px-2 mt-4 2xl:p-4 h-full">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DefaultLayout;
