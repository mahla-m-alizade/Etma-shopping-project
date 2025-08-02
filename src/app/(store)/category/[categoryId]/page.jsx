'use client';

import { getCategories, getFilters } from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import { FilterDesktop } from '@/components/pages/product-list/FilterDesktop';
import ProductList from '@/components/pages/products/ProductList';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Products() {
  const pathname = usePathname();
  const categoryId = pathname.split('/').pop();
<<<<<<< HEAD
=======

>>>>>>> cc2f1a1 (first commit-first branch)
  const { value: businessId } = usePersistentState('businessId');
  const [isFilterOpen, setFilterProductDialogOpen] = useState(true);
  const { data: filters, loading } = useFetch(getFilters, {});
  const { data: categoryList, refetch } = useFetch(getCategories, {
    businessId,
    categoryId
  });

  const title = categoryList?.find((obj) => obj.id == categoryId);
<<<<<<< HEAD
=======

>>>>>>> cc2f1a1 (first commit-first branch)
  const [productsFilter, setProductsFilter] = useState({
    categoryID: null,
    pageSize: 2,
    pageSelected: 1,
    existStatus: null,
    param: null,
    minAmount: null,
    maxAmount: null,
    searchArray: null,
    serachPlaceArray: null,
    countryArray: null,
    provinesArray: null,
    cityArray: null,
    placeArray: null
  });

  const handleFilterChange = (newFilters) => {
    setProductsFilter((prev) => ({
      ...prev,
      ...newFilters,
      pageSelected: 1
    }));
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setFilterProductDialogOpen(false);
      } else {
        setFilterProductDialogOpen(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="w-full">
      <div className="flex flex-col justify-center mx-4 md:mx-6">
        <div className="w-full">
          <div className="flex items-baseline justify-between pt-8">
            <h1 className="text-lg md:text-2xl font-bold tracking-tight text-gray-900 mt-0">
              {title?.title ? ` محصولات   ${title?.title}` : 'همه محصولات'}
            </h1>
          </div>
          <section aria-labelledby="products-heading" className="pt-1">
            <div className="w-12/12 flex flex-row gap-4">
              <div className={`hidden lg:block w-2/12`}>
                {loading ? (
                  <BoxLoader size="filterList" />
                ) : (
                  <FilterDesktop onFilterChange={handleFilterChange} />
                )}
              </div>
              <div className="flex-1 w-10/12">
                <div className="bg-white ">
                  <div className="mx-auto">
                    <ProductList
                      productsFilter={productsFilter}
                      filters={filters}
                      isFilterOpen={isFilterOpen}
                      setFilterProductDialogOpen={setFilterProductDialogOpen}
                      onFilterChange={handleFilterChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
