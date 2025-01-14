'use client';

import { getProducts } from '@/api/apis';
import CardLoader from '@/components/base/loaders/CardLoader';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductItem from './ProductItem';

const ProductList = ({ productsFilter, isFilterOpen, filters }) => {
  const { categoryId } = useParams();
  const { value: businessId } = usePersistentState('businessId');
  const { data: productList, loading } = useFetch(getProducts, {
    ...productsFilter,
    businessId
  });

  // const [listItems, setListItems] = useState([]);

  // useEffect(() => {
  //   if (productList) {
  //     setListItems(productList)
  //   }

  //   window.addEventListener('scroll', handleScroll);
  //   return () => window.removeEventListener('scroll', handleScroll);

  //   function handleScroll() {
  //     if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight) return;
  //   }

  // }, [productList]);

  return (
    <div
      className={` mt-6 md:mt-0 grid gap-0 flex-grow ${
        isFilterOpen
          ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4'
      }`}
    >
      {loading ? (
        <CardLoader length={25} />
      ) : (
        productList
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
          ))
      )}
    </div>
  );
};

export default ProductList;
