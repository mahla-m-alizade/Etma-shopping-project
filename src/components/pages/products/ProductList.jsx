'use client';

import { getProducts } from '@/api/endpoint';
import { useBusinessId } from '@/hooks/useBusinessId';
import useFetchOnce from '@/hooks/useFetch';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductItem from './ProductItem';
import CardLoader from '@/components/base/loaders/CardLoader';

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
  const { data: productList, loading } = useFetchOnce(getProducts, {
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
    businessId: +businessId
  });

  console.log('productlist =>>>>>>>>>>>>>', productList);




  return (
    <div
      className={` mt-6 md:mt-0 grid gap-0 flex-grow ${isFilterProductDialogOpen
        ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4'
        }`}
    >
      {loading
        ?
        <CardLoader length={25} />
        : productList
          ?.sort((a, b) =>
            filters.byPrice ? a.price - b.price : b.price - a.price
          )
          ?.map(({ id, name, price, mainPhoto }, index) => (
            <ProductItem
              id={id}
              key={id}
              name={name}
              price={price}
              mainPhoto={mainPhoto}
              loading={loading}
            />
          ))}
    </div>
  );
};

export default ProductList;


