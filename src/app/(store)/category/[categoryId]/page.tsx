'use client';
import PriceFilter from '@/components/filters/FilterProductDialog';
import FilterProductSection from '@/components/filters/FilterProductSection';
import ProductList from '@/components/product/ProductList';
import { toggleItem } from '@/utils/utils';
import { useCallback, useEffect, useState } from 'react';

export default function Products() {
  const [isFilterProductDialogOpen, setFilterProductDialogOpen] =
    useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState();
  const [pageIndex, setPageIndex] = useState();
  const [pageCount] = useState(12);
  const [isExist, setExist] = useState(true);

  const handleScroll = useCallback(() => {
    const isAtBottom =
      window.scrollY + window.innerHeight + 200 >= document.body.scrollHeight;
    console.log(isAtBottom);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <>
      <div className="flex flex-col justify-center mx-4 lg:mx-44">
        <div className="w-full">
          <div className="flex items-baseline justify-between border-b border-gray-200 lg:pb-6 lg:pt-12 pt-8">
            <h1 className="text-lg lg:text-2xl font-bold tracking-tight text-cyan-800  mt-0">
              پوشاک
            </h1>
            <div className="flex items-center">
              <div className="relative inline-block text-left"></div>
              <button
                type="button"
                className="ml-4 p-2 text-cyan-800 sm:ml-6 lg:hidden"
                onClick={() => setFilterProductDialogOpen(true)}
              >
                <span className="sr-only">Filters</span>
                <svg
                  className="h-5 w-5"
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.628 1.601C5.028 1.206 7.49 1 10 1s4.973.206 7.372.601a.75.75 0 01.628.74v2.288a2.25 2.25 0 01-.659 1.59l-4.682 4.683a2.25 2.25 0 00-.659 1.59v3.037c0 .684-.31 1.33-.844 1.757l-1.937 1.55A.75.75 0 018 18.25v-5.757a2.25 2.25 0 00-.659-1.591L2.659 6.22A2.25 2.25 0 012 4.629V2.34a.75.75 0 01.628-.74z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
          <section aria-labelledby="products-heading" className="lg:pt-6 pt-1">
            <h2 id="products-heading" className="sr-only">
              Products
            </h2>
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
              <FilterProductSection
                selectedItems={selectedItems}
                minPrice={minPrice}
                maxPrice={maxPrice}
                handleSelectedId={(id: any) => {
                  setSelectedItems((prev) => toggleItem(prev, id));
                }}
                handleMinPrice={(price: any) => setMinPrice(price)}
                handleMaxPrice={(price: any) => setMaxPrice(price)}
                isExist={isExist}
                handleExist={() => {
                  setExist((prev) => !prev);
                }}
              />
              <div className="lg:col-span-3">
                <div className="bg-white">
                  <div className="mx-auto max-w-2xl sm:px-6 sm:py-24 lg:py-0 lg:max-w-7xl lg:px-8">
                    <ProductList
                      selectedItems={selectedItems}
                      minPrice={minPrice}
                      maxPrice={maxPrice}
                      pageIndex={pageIndex}
                      pageCount={pageCount}
                      isExist={isExist}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {isFilterProductDialogOpen && <PriceFilter />}
    </>
  );
}
