'use client';

import { getProducts } from '@/api/apis';
import CardLoader from '@/components/base/loaders/CardLoader';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ProductItem from './ProductItem';
import { PiSortAscending } from 'react-icons/pi';
import Link from 'next/link';
import { FilterMobile } from '../product-list/FilterMobile';

const SORT_OPTIONS = [
  'مرتبط‌ترین',
  'پربازدیدترین',
  'جدیدترین',
  'پرفروش‌ترین',
  'گران‌ترین',
  'ارزان‌ترین',
  'پیشنهاد خریداران',
  'سریع‌ترین ارسال'
];

const ProductList = ({ productsFilter, filters, onFilterChange }) => {
  const { value: businessId } = usePersistentState('businessId');
  const { data: productList, loading } = useFetch(getProducts, {
    ...productsFilter,
    businessId
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (
    !loading &&
    (productList === undefined || productList.length === 0) &&
    Object.keys(productsFilter || {}).length > 0
  ) {
    return (
      <div className="w-full h-full flex items-center justify-center py-10">
        <div className="bg-red-100 text-red-700 p-6 rounded-md text-center text-sm md:text-base">
          موردی مطابق با فیلترهای انتخابی یافت نشد
        </div>
        {/* <div className="">
          <div className=""> برداشتن فیلتر</div>
          <div className="">
            <FilterMobile />
          </div>
        </div> */}
      </div>
    );
  }

  return (
    <div>
      <>
        <div className="w-full flex justify-between items-center border-b border-gray-300 py-4">
          {loading ? (
            <BoxLoader className="h-6 sm:w-6/12 w-3/12" />
          ) : (
            <div className="flex items-center gap-3 text-gray-600 text-sm">
              <PiSortAscending
                className="cursor-pointer h-6 w-6"
                onClick={() => isMobile && setIsDropdownOpen(!isDropdownOpen)}
              />
              <span className="hidden lg:block font-bold text-xs">
                مرتب سازی:
              </span>
              {SORT_OPTIONS.map((option) => (
                <div
                  key={option}
                  className="hidden font-medium lg:block text-xs hover:text-blue-600 cursor-pointer"
                >
                  {option}
                </div>
              ))}
            </div>
          )}

          {loading ? (
            <BoxLoader size="smTitle" />
          ) : (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>{productList?.length}</span>
              <span>کالا</span>
              <FilterMobile onFilterChange={onFilterChange} />
            </div>
          )}
        </div>

        {isDropdownOpen && (
          <div
            ref={dropdownRef}
            className="absolute top-28 right-4 bg-white shadow-md border rounded-md w-48 z-10"
          >
            <ul className="text-right text-gray-600">
              {SORT_OPTIONS.map((option) => (
                <li
                  key={option}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6  md:mt-0 grid gap-0 flex-grow grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 ">
          {loading ? (
            <CardLoader length={25} />
          ) : (
            productList
              ?.sort((a, b) =>
                filters?.byPrice ? a.price - b.price : b.price - a.price
              )
              .map((product) => <ProductItem key={product.id} {...product} />)
          )}
        </div>
      </>
    </div>
  );
};

export default ProductList;
