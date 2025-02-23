'use client';

import { getProducts } from '@/api/apis';
import CardLoader from '@/components/base/loaders/CardLoader';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ProductItem from './ProductItem';
import { FaFilter } from 'react-icons/fa';
import { PiSortAscending } from "react-icons/pi";
import BoxLoader from '@/components/base/loaders/BoxLoader';



const ProductList = ({ productsFilter, isFilterOpen, filters, setFilterProductDialogOpen }) => {
  const { categoryId } = useParams();
  const { value: businessId } = usePersistentState('businessId');
  const { data: productList, loading } = useFetch(getProducts, {
    ...productsFilter,
    businessId
  });


  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const handleOutsideClick = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const DropdownOpenHandler = () => {
    if (window.innerWidth < 1024) {
      setIsDropdownOpen((prev) => !prev)
    }
  }


  return (
    <div className="">
      <div className="w-full flex items-baseline border-b border-gray-300 md:pb-6 md:pt-12 pt-8 pb-2">
        <div className="w-full flex justify-between">
          {
            loading ? <BoxLoader size="text" /> :
              <div className="w-full flex text-sm items-center gap-3">
                <PiSortAscending
                  className="text-gray-600 cursor-pointer h-7 w-7 lg:h-5 lg:w-5"
                  onClick={DropdownOpenHandler}
                />
                <span className="text-gray-600 font-bold text-xs hidden lg:block">
                  مرتب سازی:
                </span>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  مرتبط‌ترین
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  پربازدیدترین
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  جدیدترین
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  پرفروش‌ترین
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  گران‌ترین
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  ارزان‌ترین
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  پیشنهاد خریداران
                </a>
                <a className="text-gray-600 hover:text-red-500 hidden lg:block text-xs">
                  سریع‌ترین ارسال
                </a>
              </div>



          }
          <div>
            <div className="w-full flex justify-between gap-2 ">
              {
                loading ? <BoxLoader size='smTitle' /> :
                  <div className="flex gap-1 items-center text-gray-500 text-xs">
                    <span className="text-xs">{productList?.length}</span>
                    <span className="text-xs">کالا</span>
                  </div>
              }
              <div className="flex items-right lg:hidden">
                <button
                  type="button"
                  className="p-2 text-sm text-primary inline-flex items-center md:border-2 md:border-primary gap-2"
                // onClick={() => setFilterProductDialogOpen((prev) => !prev)}
                >
                  <FaFilter />
                </button>
              </div>
            </div>
            {isDropdownOpen && (
              <div
                ref={dropdownRef}
                className="absolute top-28 right-4 bg-white shadow-md border border-gray-300 rounded-md w-48 z-10"
              >
                <ul className="flex flex-col text-right">
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    مرتبط‌ترین
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    پربازدیدترین
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    جدیدترین
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    پرفروش‌ترین
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    گران‌ترین
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    ارزان‌ترین
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    پیشنهاد خریداران
                  </li>
                  <li
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    سریع‌ترین ارسال
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      <div
        className='mt-6 md:mt-0 grid gap-0 flex-grow grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 '
      >
        {loading ? (
          <CardLoader length={25} />
        ) : (
          productList
            ?.sort((a, b) =>
              filters?.byPrice ? a.price - b.price : b.price - a.price
            )
            ?.map(({ id, name, price, mainPhoto, discount }, index) => (
              <ProductItem
                id={id}
                key={id}
                name={name}
                price={price}
                mainPhoto={mainPhoto}
                discount={discount}
              />
            ))
        )}
      </div>
    </div>
  );
};

export default ProductList;


