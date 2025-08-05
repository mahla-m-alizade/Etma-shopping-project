'use client';

import InputTypeBase from '@/components/base/input/InputTypeBase';
import SearchResultContent from './SearchResultContent';
import { useState, useEffect } from 'react';
import { IoIosSearch } from 'react-icons/io';
import {
  Popover,
  PopoverHandler,
  PopoverContent
} from '@material-tailwind/react';

export default function DesktopSearchMegaMenue() {
  const [searchValue, setSearchValue] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
  }, [isMenuOpen]);
  return (
    <div className="relative max-lg:hidden ">
      {isMenuOpen && (
        <div
          className="fixed inset-0 !z-30 bg-black bg-opacity-20 transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)} // clicking the backdrop closes it
        ></div>
      )}
      <Popover
        open={isMenuOpen}
        handler={setIsMenuOpen}
        placement="bottom-start"
        dismiss={{ outsidePress: true, escapeKey: true }}
      >
        <PopoverHandler>
          <div className="w-full cursor-pointer">
            <div className="relative">
              <InputTypeBase
                type="text"
                id="default-search"
                className="px-12 my-auto w-full focus:outline-none focus:ring-0 focus:border-none text-sm text-gray-900 bg-gray-100 rounded-md border-none"
                placeholder="جستجو"
                autoComplete="off"
                onFocus={() => setIsMenuOpen(true)} // open on focus
              />
              <button className="text-white absolute right-0.5  focus:outline-none font-medium px-1  top-1/2 -translate-y-1/2  text-xs lg:text-base">
                <IoIosSearch className="text-gray-400 font-bold" size={24} />
              </button>
            </div>
          </div>
        </PopoverHandler>

        <PopoverContent className="w-[610px] max-h-[400px]  z-50 shadow-lg p-4 !right-[188px] !top-[73px] ">
          <div
            onClick={(e) => e.stopPropagation()}
            className="border-b-2 border-teal-500 rounded-md relative"
          >
            <InputTypeBase
              type="text"
              id="search-inside-menu"
              value={searchValue}
              onChange={(value) => setSearchValue(value)}
              className="px-12 my-auto w-full focus:outline-none focus:ring-0 focus:border-none text-sm text-gray-900 bg-white rounded-md border-none "
              placeholder=""
              autoComplete="off"
              onKeyDown={(e) => e.stopPropagation()}
            />
          </div>
          <div className="pt-5 overflow-y-auto max-h-[300px]">
            <p className="px-2">نتایج جست‌وجو</p>
            <div className="h-full">
              <SearchResultContent value={searchValue} />
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
