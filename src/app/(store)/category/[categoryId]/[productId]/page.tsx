'use client';
import { getProduct } from '@/api/endpoint';
import Breadcrumb from '@/components/common/Breadcrumb';
import BestSeller from '@/components/single-product/BestSeller';
import ProductGalleries from '@/components/single-product/ProductGalleries';
import ProductTabs from '@/components/single-product/ProductTabs';
import Seller from '@/components/single-product/Seller';
import SizeFilter from '@/components/single-product/SizeFilter';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Store() {
  const params = useParams();
  const [product, setProduct] = useState();

  // Access query params
  console.log(params);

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
    mostPopular: false,
    priceLowToHigh: false,
    priceHighToLow: false
  });

  useEffect(() => {
    (async () => {
      const productInfo = await getProduct({
        ProductID: 3
      });
      console.log(productInfo);
      setProduct(productInfo);
    })();
  }, []);

  return (
    <div className="w-11/12 lg:w-11/17 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="w-12/12 lg:w-3/12">
        <Breadcrumb />
      </div>
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-2/12 flex justify-center">
          <ProductGalleries />
        </div>
        <div className="w-12/12 lg:w-8/12">
          <div className="gap-4 text-base">
            <h1 className="text-xl lg:text-2xl text-gray-800 text-center lg:text-right">
              پوشاک
            </h1>
            <p className="text-gray-600 text-center lg:text-right mt-1 text-sm">
              کد: 123
            </p>
          </div>
          <div className="flex gap-2">
            <p className="text-center lg:text-right text-gray-600">وضعیت:</p>
            <p className="text-green-600 text-center lg:text-right">موجود</p>
          </div>
          <div className="flex items-center py-5 border-y-2 border-gray-100 my-5 gap-10">
            {/* <ColorFilter
              title=""
              items={items}
              handleProductListParam={handleProductListParam}
              productListParam={productListParam}
            /> */}
            <SizeFilter />
          </div>
        </div>
        <div className="w-12/12 lg:w-2/12 flex justify-center">
          <BestSeller />
        </div>
      </div>
      <div className="py-4 overflow-x-auto mt-2">
        <Seller />
      </div>
      <ProductTabs />
    </div>
  );
}
function async() {
  throw new Error('Function not implemented.');
}
