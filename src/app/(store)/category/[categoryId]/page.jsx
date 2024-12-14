'use client';
import { getFilters } from '@/api/endpoint';
import FilterProductDialog from '@/components/filters/FilterProductDialog';
import FilterProductSection from '@/components/filters/FilterProductSection';
import ProductList from '@/components/pages/products/ProductList';
import { useCallback, useEffect, useState } from 'react';
import { FaFilter } from 'react-icons/fa';

export default function Products() {
  const [isFilterProductDialogOpen, setFilterProductDialogOpen] =
    useState(true);
  const [filters, setFilters] = useState([]);

  useEffect(() => {
    const fetchFilters = async () => {
      const result = await getFilters();
      setFilters(result);
    };
    fetchFilters();
  }, []);

  const [productListParam, setProductListParam] = useState({
    selectedItems: [],
    minPrice: null,
    maxPrice: null,
    pageIndex: null,
    pageCount: 12,
    isExist: true,
    CountryArray: [1],
    ProvincesArray: null,
    CityArray: null,
    PlaceArray: null,
    byPrice: false,
    BusinessID: 1
  });

  const handleScroll = useCallback(() => {
    if (
      window.scrollY + window.innerHeight + 200 >=
      document.body.scrollHeight
    ) {
      // Logic for handling scroll to bottom
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleScroll]);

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
    <div>
      <div className="flex flex-col justify-center mx-4 md:mx-44">
        <div className="w-full">
          <div className="flex items-baseline justify-between border-b border-gray-300 md:pb-6 md:pt-12 pt-8 pb-2">
            <h1 className="text-lg md:text-2xl font-bold tracking-tight text-cyan-800 mt-0">
              پوشاک
            </h1>
            <div className="flex items-right">
              <button
                type="button"
                className="p-2 text-sm text-cyan-800 inline-flex items-center md:border-2 md:border-cyan-700 gap-2"
                onClick={() => setFilterProductDialogOpen((prev) => !prev)}
              >
                <span className="hidden md:block">{` ${
                  isFilterProductDialogOpen ? 'عدم' : ''
                } نمایش فیلتر`}</span>
                <FaFilter />
              </button>
            </div>
          </div>
          <section aria-labelledby="products-heading" className="md:pt-6 pt-1">
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-4">
              {isFilterProductDialogOpen && (
                <FilterProductSection
                  productListParam={productListParam}
                  handleProductListParam={(key, value) =>
                    setProductListParam((prev) => ({
                      ...prev,
                      [key]: value
                    }))
                  }
                  filters={filters}
                />
              )}
              <div className="md:col-span-3">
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
          handleProductListParam={(key, value) =>
            setProductListParam((prev) => ({
              ...prev,
              [key]: value
            }))
          }
          filters={filters}
          handleOpenDialog={() => setFilterProductDialogOpen(false)}
        />
      )}
    </div>
  );
}
