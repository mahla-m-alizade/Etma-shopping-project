'use client';
import appConfig from '@/config/appConfig';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import SearchResultContent from './SearchResultContent';

export default function DesktopSearch() {
  console.log(appConfig.colors.background);

  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div className="max-sm:hidden">
      <Menu
        open={openMenu}
        handler={setOpenMenu}
        placement="bottom-start"
        lockScroll={true}
      >
        <MenuHandler>
          <div className="relative">
            <div className="flex absolute inset-y-0 left-0 items-center pl-3 pointer-events-none">
              <IoIosSearch className="text-primary" size={24} />
            </div>
            <input
              type="search"
              id="default-search"
              className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-50 lg:text-base"
              placeholder=""
              required
              title="لطفا عبارت موردنظر خود را تایپ کنید"
            />
            <button className="text-white absolute right-0.5 bottom-0.5 bg-primary focus:ring-4 focus:outline-nonefont-medium px-1.5 py-2.5 text-xs lg:text-base">
              جستجو
            </button>
          </div>
        </MenuHandler>
        <MenuList
          className="max-h-60 !top-[98px]  shadow-xl rounded-md w-[500px] max-lg:w-[300px] overflow-y-scroll  [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:rounded-full
  [&::-webkit-scrollbar-track]:bg-gray-100
  [&::-webkit-scrollbar-thumb]:rounded-full
  [&::-webkit-scrollbar-thumb]:bg-gray-300"
        >
          <SearchResultContent />
        </MenuList>
      </Menu>
    </div>
  );
}
