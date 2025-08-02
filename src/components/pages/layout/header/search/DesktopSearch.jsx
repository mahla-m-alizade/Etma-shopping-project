'use client';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ModalSearchDesktop from '@/components/base/modal/ModalSearchDesktop';
import { useState } from 'react';
import { IoIosSearch } from 'react-icons/io';

export default function DesktopSearch() {
  const [searchValue, setSearchValue] = useState('');
  const [open, setOpen] = useState(false);

  return (
<<<<<<< HEAD
    <div className="max-sm:hidden">
=======
    <div className="max-sm:hidden w-full">
>>>>>>> cc2f1a1 (first commit-first branch)
      {!open && (
        <div className="relative" onClick={() => setOpen(true)}>
          <InputTypeBase
            type="text"
            id="default-search"
            className="p-3 px-12 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md border-none"
<<<<<<< HEAD
            placeholder="جستجو"
            autoComplete="off"
          />
=======
            // placeholder="جستجو"
            autoComplete="off"
          />
          <label
            htmlFor="default-search"
            className="absolute top-2 right-10 text-md  text-gray-500 pointer-events-none flex gap-2 "
          >
            جستجو در{' '}
            <span className="text-primary font-bold text-lg">اتما</span>
          </label>
>>>>>>> cc2f1a1 (first commit-first branch)
          <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-none font-medium px-1 py-2.5 text-xs lg:text-base">
            <IoIosSearch className=" text-gray-500 " size={24} />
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
