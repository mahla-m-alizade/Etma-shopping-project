'use client';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import React, { useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import SearchResultContent from './SearchResultContent';

export default function DesktopSearch() {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div className='max-sm:hidden'>
      <Menu open={openMenu} handler={setOpenMenu} placement="bottom-start">
        <MenuHandler>
          <div className="relative">
            <div className="flex absolute inset-y-0 left-0 items-center pl-3 pointer-events-none">
              <IoIosSearch className=" text-gray-500" size={24} />
            </div>
            <input
              type="search"
              id="default-search"
              className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-50 lg:text-base"
              placeholder=""
              required
              title="لطفا عبارت موردنظر خود را تایپ کنید"
            />
            <button
              className="text-white absolute right-0.5 bottom-0.5 bg-cyan-800 focus:ring-4 focus:outline-nonefont-medium px-1.5 py-2.5 text-xs lg:text-base"
              //   onClick={handleOpen}
            >
              جستجو
            </button>
          </div>
        </MenuHandler>
        <MenuList
          className="max-h-60 bg-cyan-800 w-[500px] max-lg:w-[300px] overflow-y-scroll rounded-none"
          placeholder={undefined}
          onPointerEnterCapture={undefined}
          onPointerLeaveCapture={undefined}
        >
          <SearchResultContent />
        </MenuList>
      </Menu>
    </div>
  );
}
