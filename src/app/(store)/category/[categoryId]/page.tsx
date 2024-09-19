'use client';
import PriceFilter from '@/components/filters/FilterProductDialog';
import FilterProductSection from '@/components/filters/FilterProductSection';
import ProductList from '@/components/product/ProductList';
import { FilterIcon } from '@heroicons/react/outline';
import { useCallback, useEffect, useState } from 'react';

export default function Products() {
  const [isFilterProductDialogOpen, setFilterProductDialogOpen] =
    useState(false);

  const [productListParam, setProductListParam] = useState({
    selectedItems: [],
    minPrice: 0,
    maxPrice: null,
    pageIndex: null,
    pageCount: 12,
    isExist: true,
    CountryArray: [1],
    ProvincesArray: null,
    CityArray: null,
    PlaceArray: null,
    mostPopular: false,
    priceLowToHigh: false,
    priceHighToLow: false
  });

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
                className="ml-4 p-2 text-cyan-800 sm:ml-6"
                onClick={() => setFilterProductDialogOpen(true)}
              >
                <span className="sr-only">Filters</span>
                <FilterIcon />
              </button>
            </div>
          </div>
          <section aria-labelledby="products-heading" className="lg:pt-6 pt-1">
            <h2 id="products-heading" className="sr-only">
              Products
            </h2>
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
              <FilterProductSection
                productListParam={productListParam}
                handleProductListParam={(key: any, value: any) => {
                  setProductListParam((prev) => ({
                    ...prev,
                    [key]: value
                  }));
                }}
              />
              <div className="lg:col-span-3">
                <div className="bg-white">
                  <div className="mx-auto max-w-2xl sm:px-6 sm:py-24 lg:py-0 lg:max-w-7xl lg:px-8">
                    <ProductList productListParam={productListParam} />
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
