
'use client';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import SearchResultContent from './SearchResultContent';
import ModalSearchDesktop from '@/components/base/modal/modalSearchDesktop';


export default function DesktopSearch() {

  const [openMenu, setOpenMenu] = useState(false);
  const [searchValue, setSearchValue] = useState('')
  const [open, setOpen] = useState(false)


  const handleSearchChange = (e) => {
    setSearchValue(e.target.value);
  };

  const handlerModal = () => {
    setOpen(() => setOpen(true))
  }



  return (
    <div className="max-sm:hidden">
      {
        !open && (
          <div className="relative" onClick={handlerModal}>
            <input
              type="search"
              id="default-search"
              className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-100 lg:text-base rounded-md"
              placeholder="جستجو"
              autoComplete="off"
            // required
            // title="لطفا عبارت موردنظر خود را تایپ کنید"
            />
            <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-nonefont-medium px-1 py-2.5 text-xs lg:text-base">
              <IoIosSearch className=" text-primary " size={24} />
            </button>
          </div>
        )
      }

      <ModalSearchDesktop open={open} setOpen={setOpen} />

    </div>
  );
}
