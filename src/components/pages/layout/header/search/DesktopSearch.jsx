'use client';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ModalSearchDesktop from '@/components/base/modal/ModalSearchDesktop';
import { useState } from 'react';
import { IoIosSearch } from 'react-icons/io';

export default function DesktopSearch() {
  const [openMenu, setOpenMenu] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);

  return (
    <div className="max-sm:hidden">
      {!open && (
        <div className="relative" onClick={() => setOpen(true)}>
          <InputTypeBase
            type="text"
            id="default-search"
            className="p-3 pl-7 lg:pl-10 px-10 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md"
            placeholder="جستجو"
            autoComplete="off"
          />
          <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-nonefont-medium px-1 py-2.5 text-xs lg:text-base">
            <IoIosSearch className=" text-primary " size={24} />
          </button>
        </div>
      )}
      <ModalSearchDesktop
        open={open}
        handleOpen={(value) => setOpen(value)}
        value={searchValue}
        onChange={(value) => setSearchValue(value)}
      />
    </div>
  );
}
