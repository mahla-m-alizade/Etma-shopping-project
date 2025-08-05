'use client';
import InputTypeBase from '@/components/base/input/InputTypeBase';
import ModalSearchDesktop from '@/components/base/modal/ModalSearchDesktop';
import SearchResultContent from './SearchResultContent';
import { useState } from 'react';
import { IoIosSearch } from 'react-icons/io';
import {
  Menu,
  MenuHandler,
  MenuList,
  MenuItem
} from '@material-tailwind/react';

export default function DesktopSearchMegaMenue() {
  const [searchValue, setSearchValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="!relative max-sm:hidden  ">
      <Menu
        className="!relative"
        dismiss={{ itemPress: false }}
        open={isMenuOpen}
        handler={setIsMenuOpen}
      >
        <div className="max-sm:hidden w-full h-auto !relative">
          <MenuHandler className=" ">
            <div>
              <InputTypeBase
                type="text"
                id="default-search"
                className=" px-12 my-auto w-full focus:outline-none focus:ring-0 focus:border-none  text-sm text-gray-900 bg-gray-100 rounded-md border-none"
                placeholder=" جستجو"
                autoComplete="off"
              />

              <button className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-none font-medium px-1 py-2.5 text-xs lg:text-base">
                <IoIosSearch className=" text-gray-400 font-bold  " size={24} />
              </button>
            </div>
          </MenuHandler>

          <MenuList className="  !top-[75px] !right-[190px] !z-50 max-h-96  p-0 ">
            <MenuItem
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <InputTypeBase
                type="text"
                id="default-search"
                value={searchValue}
                onChange={(value) => setSearchValue(value)}
                className=" px-12 my-auto w-full focus:outline-none focus:ring-0 focus:border-none  text-sm text-gray-900 bg-gray-100 rounded-md border-none"
                placeholder=" جستجو"
                autoComplete="off"
              />

              <p className="text-white absolute right-0.5 bottom-0.5 focus:ring-4 focus:outline-none font-medium px-1 py-2.5 text-xs lg:text-base">
                <IoIosSearch className=" text-gray-400 font-bold  " size={24} />
              </p>
            </MenuItem>
            <MenuItem>
              <p className="px-2">نتایج جست و جو</p>
              {
                <SearchResultContent
                  value={searchValue}
                  // handelOpen={() => handleOpen(false)}
                />
              }
            </MenuItem>
          </MenuList>
        </div>
      </Menu>
    </div>
  );
}
