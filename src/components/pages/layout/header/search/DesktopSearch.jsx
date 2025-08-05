'use client';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ModalSearchDesktop from '@/components/base/modal/ModalSearchDesktop';
import { useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';

export default function DesktopSearch() {
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);

  return (
    <div className="max-sm:hidden w-full h-auto relative ">
      {!open && (
        <div className=" relative" onClick={() => setOpen(true)}>
          <InputTypeBase
            type="text"
            id="default-search"
            className=" px-12 my-auto w-full ocus:outline-none focus:ring-0 focus:border-none  text-sm text-gray-900 bg-gray-100 rounded-md border-none"
            placeholder=" جستجو"
            autoComplete="off"
          />

          <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-none font-medium px-1 py-2.5 text-xs lg:text-base">
            <IoIosSearch className=" text-gray-400 font-bold  " size={24} />
          </button>
        </div>
      )}
      <div className="fixed  z-50 h-auto">
        <ModalSearchDesktop
          open={open}
          handleOpen={(value) => setOpen(value)}
          value={searchValue}
          onChange={(value) => setSearchValue(value)}
        />
      </div>
    </div>
  );
}
