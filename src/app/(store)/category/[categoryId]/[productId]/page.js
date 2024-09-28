'use client';
import { getProduct } from '@/api/endpoint';
import Breadcrumb from '@/components/common/Breadcrumb';
import BestSeller from '@/components/product/BestSeller';
import ProductDescription from '@/components/product/ProductDescription';
import ProductFilter from '@/components/product/ProductFilter';
import ProductGalleries from '@/components/product/ProductGalleries';
import ProductInfo from '@/components/product/ProductInfo';
import ProductSlider from '@/components/product/ProductSlider';
import ProductStatus from '@/components/product/ProductStatus';
import ProductTabs from '@/components/product/ProductTabs';
import Seller from '@/components/product/Seller';
import { isEffectiveInPriceProductParameter } from '@/utils/utils';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Store() {
  debugger;
  const { productId } = useParams();
  const [product, setProduct] = useState();

  const [productListParam, setProductListParam] = useState([]);
  const [sellers, setSellers] = useState();
  const [hasFilterSeller, setHasFilterSeller] = useState(true);
  useEffect(() => {
    (async () => {
      const productData = await getProduct({
        ProductID: productId
      });
      console.log({ productData })
      setProduct(productData);
    })();
  }, [productId]);

  useEffect(() => {
    const sellectedIds = productListParam.map(({ id }) => id);
    const bestMatchedSeller = product?.sellerDetail.filter(({ ArrayParametrID }) => sellectedIds.every(val => JSON.parse(ArrayParametrID).includes(val)));
    setSellers(bestMatchedSeller);
  }, [productListParam, product])

  return (
    <div className="w-11/12 lg:w-9/12 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-9/12">
          <div className='w-12/12 flex flex-col lg:flex-row gap-4'>
            <ProductGalleries main={product?.productMaster?.MainPhotoLink} />
            <div className="w-full lg:w-8/12 flex flex-col gap-y-4">
              <Breadcrumb />
              <ProductInfo name={product?.productMaster?.Name} id={product?.productMaster?.ID} />
              <ProductStatus isAvailable={true} />
              <ProductFilter product={product} productListParam={productListParam} handleFilter={(items) => setProductListParam(items)} />
              <ProductDescription description={product?.productMaster?.Memo} />
            </div>
          </div>
          <Seller sellers={sellers} />
          <ProductTabs memo={product?.productMaster?.Memo} noneEffectiveParameter={isEffectiveInPriceProductParameter(product?.productParameter, false)} />
        </div>
        <BestSeller />
      </div>
      <div>
        {
          product?.groupDetail?.map(({ ProductGroup, Name, ID }) => (
            <ProductSlider title={Name} key={ID} productGroup={ProductGroup} />
          ))
        }
      </div>
    </div>
  );
}
function async() {
  throw new Error('Function not implemented.');
}
