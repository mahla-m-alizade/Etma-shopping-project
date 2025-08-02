'use client';
import { getCategories } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useState } from 'react';

import Link from 'next/link';
import { BiCategory } from 'react-icons/bi';
import { HiOutlineChevronDown } from 'react-icons/hi';

const MegaMenu = () => {
  const [parentIds, setParentIds] = useState([]);
  const [activeId, setActiveId] = useState(0);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, {
    businessId
  });

  const step1Categories = categoryList?.filter((cat) => cat.step === 1);
  const step2Categories = categoryList?.filter((cat) => cat.step === 2);
  const step3Categories = categoryList?.filter((cat) => cat.step === 3);

  const nestedCategories = step2Categories?.map((cat) => ({
    ...cat,
    subCategories: step3Categories?.filter((sub) => sub.parentId === cat.id)
  }));

  return (
<<<<<<< HEAD
    <div id="mega-menu" className="flex items-center h-10">
=======
    <div id="mega-menu" className="flex items-center h-10  z-[10000] relative">
>>>>>>> cc2f1a1 (first commit-first branch)
      <Menu
        dismiss={{ itemPress: false }}
        animate={{ mount: { y: 0 }, unmount: { y: 25 } }}
        placement="bottom-end"
        lockScroll={true}
<<<<<<< HEAD
=======
        className="relative "
>>>>>>> cc2f1a1 (first commit-first branch)
      >
        <MenuHandler>
          <div className="text-gray-900 cursor-pointer flex items-center text-xs lg:text-base lg:font-medium py-1 gap-1 h-10 relative group">
            <span className="flex items-center justify-center gap-1">
              <BiCategory size={24} className="text-primary ml-2" />
              دسته‌بندی
              <HiOutlineChevronDown size={20} className="text-primary mr-1" />
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-700  group-hover:w-full transition-all duration-500"></span>
          </div>
        </MenuHandler>
<<<<<<< HEAD
        <MenuList className="sm:!top-36  w-8/12 max-xl:w-9/12 max-lg:w-full p-0 shadow-2xl rounded-md  !-z-50">
          <div className="flex flex-row w-full min-h-96 !z-50">
=======
        <MenuList
          className="sm:!top-36  w-8/12 max-xl:w-9/12 max-lg:w-full p-0 shadow-2xl rounded-md fixed  z-[9999] !important"
          style={{ zIndex: 9999, position: 'fixed' }}
        >
          <p>MenuList</p>
          <div className="!z-50 flex flex-row w-full min-h-96 ">
>>>>>>> cc2f1a1 (first commit-first branch)
            <div className="w-1/5 max-lg:w-2/6 bg-primary text-gray-200 p-5 rounded-r-md !z-50">
              {step1Categories?.map((cat) => (
                <div
                  key={cat.id}
                  className={`cursor-pointer p-2 ${
                    activeId === cat.id ? 'bg-gray-200 text-primary ' : ''
                  }`}
                  onMouseEnter={() => setActiveId(cat.id)}
                >
                  {cat.title}
                </div>
              ))}
            </div>
<<<<<<< HEAD
            <div className="flex-1 grid grid-cols-4 md:grid-cols-6 text-gray-200 rounded-l-md z-50 p-5">
=======
            <div className="flex-1 grid grid-cols-4 md:grid-cols-6 text-gray-200 rounded-l-md !z-50 p-5">
>>>>>>> cc2f1a1 (first commit-first branch)
              {nestedCategories
                ?.filter((cat) => cat.parentId === activeId)
                ?.map((cat) => (
                  <div key={cat.id} className="p-2">
                    <h4 className="font-bold">{cat.title}</h4>
                    <ul className="text-sm text-gray-200 mt-2">
                      {cat.subCategories.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/category/${sub.id}`}
                          className="text-gray-200 text-sm"
                        >
                          <li className="mt-1 hover:text-black">{sub.title}</li>
                        </Link>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </MenuList>
      </Menu>
    </div>
  );
};

export default MegaMenu;
