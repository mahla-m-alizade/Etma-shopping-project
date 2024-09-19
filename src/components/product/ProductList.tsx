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
  }
}: any) => {
  const params = useParams();
  const { categoryId } = params;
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
      console.log(result);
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
    <div className="mt-6 lg:mt-0 grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
      {productList?.map(({ id, name, price, mainPhoto }) => (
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
