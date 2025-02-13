'use client';

import { getFilters } from '@/api/apis';
import FilterProductDialog from '@/components/base/filters/FilterProductDialog';
import FilterProductSection from '@/components/base/filters/FilterProductSection';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import FiltersComponent from '@/components/pages/product-list/FiltersComponent';
import ProductList from '@/components/pages/products/ProductList';
import useFetch from '@/hooks/useFetch';
import { useEffect, useState } from 'react';
import { FaFilter } from 'react-icons/fa';



export default function Products() {


  const [isFilterOpen, setFilterProductDialogOpen] = useState(true);
  const { data: filters, loading } = useFetch(getFilters);
  const [productsFilter, setProductsFilter] = useState({
    selectedItems: [],
    minPrice: null,
    maxPrice: null,
    pageIndex: 1,
    pageCount: 10,
    isExist: true,
    countryArray: [1],
    provincesArray: null,
    cityArray: null,
    PlaceArray: null,
    byPrice: false,
    businessID: 1
  });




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
    <div className='w-full'>
      <div className="flex flex-col justify-center mx-4 md:mx-6">
        <div className="w-full">
          <div className="flex items-baseline justify-between  md:pb-6 md:pt-12 pt-8 pb-2">
            <h1 className="text-lg md:text-2xl font-bold tracking-tight text-primary mt-0">
              پوشاک
            </h1>
          </div>
          <section aria-labelledby="products-heading" className="md:pt-6 pt-1">
            <div className="flex flex-row gap-4">
              <div className={`hidden lg:block w-64`}>
                {
                  loading ? <BoxLoader size='filterList' /> : <FiltersComponent />
                }

                {/* {isFilterOpen && (
                  <FilterProductSection
                    productsFilter={productsFilter}
                    handleProductsFilter={(key, value) =>
                      setProductsFilter((prev) => ({
                        ...prev,
                        [key]: value
                      }))
                    }
                    filters={filter
                    s}
                  />
                )} */}
              </div>
              <div className="flex-1">
                <div className="bg-white">
                  <div className="mx-auto">
                    <ProductList
                      productsFilter={productsFilter}
                      filters={filters}
                      isFilterOpen={isFilterOpen}
                      setFilterProductDialogOpen={setFilterProductDialogOpen}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {/* {isFilterOpen && (
        <FilterProductDialog
          productsFilter={productsFilter}
          handleProductsFilter={(key, value) =>
            setProductsFilter((prev) => ({
              ...prev,
              [key]: value
            }))
          }
          filters={filters}
          handleOpenDialog={() => setFilterProductDialogOpen(false)}
        />
      )} */}
    </div>
  );
}
