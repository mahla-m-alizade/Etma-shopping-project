'use client';
import { getProducts } from '@/api/endpoint';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductItem from './ProductItem';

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
  filters
}: any) => {
  const { categoryId } = useParams();
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await getProducts({
        CategoryID: +categoryId,
        SearchArray: selectedItems,
        MinAmount: minPrice,
        MaxAmount: maxPrice,
        Param: search,
        PageSelected: pageIndex,
        PageSize: pageCount,
        ExistStatus: +!isExist,
        CountryArray: country,
        Province: province,
        CityArray: city
      });
      setProductList(result);
    })();
  }, [
    categoryId,
    selectedItems,
    minPrice,
    maxPrice,
    search,
    pageCount,
    pageIndex,
    isExist,
    country,
    province,
    city
  ]);

  return (
    <div className="mt-6 md:mt-0 grid gap-x-6 gap-y-10 grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xl:gap-x-8">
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
    </div>
  );
};

export default ProductList;
