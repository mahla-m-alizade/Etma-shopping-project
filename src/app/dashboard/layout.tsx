'use client';
import Header from '@/layout/dashboard/Header';
import Sidebar from '@/layout/dashboard/Sidebar/index';
import { Drawer } from '@material-tailwind/react';
import { useState } from 'react';
import { HiOutlineMenu } from 'react-icons/hi';
const DefaultLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const openDrawer = () => setIsDrawerOpen(true);
  const closeDrawer = () => setIsDrawerOpen(false);
  return (
    <div className="dark:bg-box-2 dark:text-body flex flex-col">
      <Header />
      <HiOutlineMenu
        size={30}
        className="text-black m-4 mb-0 cursor-pointer md:hidden self-end"
        onClick={openDrawer}
      />
      <div className="flex h-screen overflow-x-hidden">
        <div className="max-md:hidden">
          <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </div>
        <Drawer
          open={isDrawerOpen}
          onClose={closeDrawer}
          placement="right"
          className="bg-transparent md:hidden"
          overlayProps={{
            className: 'md:hidden z-[9999]'
          }}
          placeholder={undefined}
          onPointerEnterCapture={undefined}
          onPointerLeaveCapture={undefined}
        >
          <Sidebar
            sidebarOpen={isDrawerOpen}
            setSidebarOpen={setIsDrawerOpen}
          />
        </Drawer>
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden bg-gray-100">
          <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DefaultLayout;
