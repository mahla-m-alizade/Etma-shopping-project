'use client';
import { getFilters } from '@/api/endpoint';
import FilterProductDialog from '@/components/filters/FilterProductDialog';
import FilterProductSection from '@/components/filters/FilterProductSection';
import ProductList from '@/components/products/ProductList';
import { useCallback, useEffect, useState } from 'react';
import { FaFilter } from 'react-icons/fa';

export default function Products() {
  const [isFilterProductDialogOpen, setFilterProductDialogOpen] =
    useState(false);
  const [filters, setFilters] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await getFilters();
      setFilters(result);
    })();
  }, []);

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
    byPrice: false
  });

  console.log({ productListParam });

  const handleScroll = useCallback(() => {
    window.scrollY + window.innerHeight + 200 >= document.body.scrollHeight;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

  return (
    <div>
      <div className="flex flex-col justify-center mx-4 lg:mx-44">
        <div className="w-full">
          <div className="flex items-baseline justify-between border-b border-gray-300 lg:pb-6 lg:pt-12 pt-8 pb-2">
            <h1 className="text-lg lg:text-2xl font-bold tracking-tight text-cyan-800  mt-0">
              پوشاک
            </h1>
            <div className="flex items-right">
              <button
                type="button"
                className="p-2 text-sm text-cyan-800 inline-flex items-center lg:border-2 lg:border-cyan-700 gap-2"
                onClick={() => setFilterProductDialogOpen((prev) => !prev)}
              >
                <span className="hidden lg:block">{` ${isFilterProductDialogOpen ? 'عدم' : ''} نمایش فیلتر`}</span>
                <FaFilter />
              </button>
            </div>
          </div>
          <section aria-labelledby="products-heading" className="lg:pt-6 pt-1">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
              {isFilterProductDialogOpen && (
                <FilterProductSection
                  productListParam={productListParam}
                  handleProductListParam={(key: any, value: any) => {
                    setProductListParam((prev) => ({
                      ...prev,
                      [key]: value
                    }));
                  }}
                  filters={filters}
                />
              )}
              <div className="lg:col-span-3">
                <div className="bg-white">
                  <div className="mx-auto">
                    <ProductList
                      productListParam={productListParam}
                      filters={filters}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {isFilterProductDialogOpen && (
        <FilterProductDialog
          productListParam={productListParam}
          handleProductListParam={(key: any, value: any) => {
            setProductListParam((prev) => ({
              ...prev,
              [key]: value
            }));
          }}
          filters={filters}
          handleOpenDialog={() => setFilterProductDialogOpen(false)}
        />
      )}
    </div>
  );
}
