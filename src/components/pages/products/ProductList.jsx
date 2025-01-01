'use client';
import { getProducts } from '@/api/endpoint';
import { useBusinessId } from '@/hooks/useBusinessId';
import useFetchOnce from '@/hooks/useFetch';
import { useParams } from 'next/navigation';
import ProductItem from './ProductItem';
import { useEffect, useState } from 'react';

const ProductList = ({
  productListParam: {
    selectedItems,
    minPrice,
    maxPrice,
    pageIndex,
    search,
    isExist,
    pageCount,
    country,
    province,
    city
  },
  isFilterProductDialogOpen,
  filters
}) => {
  const { categoryId } = useParams();
  const { businessId } = useBusinessId();
  const { data: productList } = useFetchOnce(getProducts, {
    CategoryID: +categoryId,
    SearchArray: selectedItems,
    MinAmount: minPrice,
    MaxAmount: maxPrice,
    Param: search,
    PageSelected: pageIndex,
    PageSize: pageCount,
    ExistStatus: +isExist,
    CountryArray: country,
    Province: province,
    CityArray: city,
    BusinessID: businessId
  });




  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (productList) {
      setLoading(false)
    }
  }, [productList])


  return (
    <div
      className={`mt-6 md:mt-0 grid gap-x-4 gap-y-10 grid-cols-2 sm:grid-cols-1 ${isFilterProductDialogOpen ? 'md:grid-cols-3' : 'md:grid-cols-4'}  xl:gap-x-8`}
    >
      {
        loading ? (
          <h1> loading ....</h1>
        ) : (
          <>
            {productList
              ?.sort((a, b) =>
                filters.byPrice ? a.price - b.price : b.price - a.price
              )
              ?.map(({ id, name, price, mainPhoto }) => (
                <ProductItem
                  id={id}
                  key={id}
                  name={name}
                  price={price}
                  mainPhoto={mainPhoto}
                />
              ))}
          </>
        )
      }
    </div>
  );
};

export default ProductList;
