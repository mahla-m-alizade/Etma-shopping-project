'use client';
import { getProductList } from '@/api/endpoint';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProductItem from './ProductItem';

const ProductList = () => {
  const params = useParams();
  const { categoryId } = params;
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await getProductList({
        CategoryID: +categoryId,
      });
      setProductList(result);
    })();
  }, [categoryId]);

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
