'use client';
import { getProduct } from '@/api/endpoint';
import Breadcrumb from '@/components/common/Breadcrumb';
import ProductDescription from '@/components/product/ProductDescription';
import ProductFilter from '@/components/product/ProductFilter';
import ProductGalleries from '@/components/product/ProductGalleries';
import ProductInfo from '@/components/product/ProductInfo';
import ProductSlider from '@/components/product/ProductSlider';
import ProductStatus from '@/components/product/ProductStatus';
import ProductTabs from '@/components/product/ProductTabs';
import Sellers from '@/components/product/Sellers';
import SingleCardSeller from '@/components/product/SingleCardSeller';
import { isEffectiveInPriceProductParameter } from '@/utils/utils';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Store() {
  const { productId } = useParams();
  const [product, setProduct] = useState();

  const [productListParam, setProductListParam] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [bestSeller, setBestSellers] = useState();
  const [hasFilterSeller, setHasFilterSeller] = useState(true);
  useEffect(() => {
    (async () => {
      const productData = await getProduct({
        ProductID: productId
      });
      setProduct(productData);
    })();
  }, [productId]);

  useEffect(() => {
    const selectedIds = productListParam.filter(({ id }) => id !== 0).map(({ id }) => id);
    const filteredSeller = product?.sellerDetail.filter(({ ArrayParametrID: ArrayParameterID }) => {
      const parsedArray = JSON.parse(ArrayParameterID);
      if (!hasFilterSeller) return true;
      if (selectedIds.length === 1) return parsedArray.includes(selectedIds[0]);
      return parsedArray.every(val => selectedIds.includes(val));
    });
    setSellers(filteredSeller);
    setBestSellers(filteredSeller?.[0]);
  }, [productListParam, product, hasFilterSeller])

  return (
    <div className="w-11/12 lg:w-9/12 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-9/12">
          <div className='w-12/12 flex flex-col lg:flex-row gap-4'>
            <ProductGalleries main={product?.productMaster?.MainPhotoLink} />
            <div className="w-full lg:w-8/12 flex flex-col gap-y-4">
              <Breadcrumb />
              <ProductInfo name={product?.productMaster?.Name} id={product?.productMaster?.ID} />
              <ProductStatus isAvailable={product?.sellerDetail.length} />
              <ProductFilter product={product} productListParam={productListParam} handleFilter={(items) => setProductListParam(items)} />
              <ProductDescription description={product?.productMaster?.Memo} />
            </div>
          </div>
          <Sellers sellers={sellers} hasFilterSeller={hasFilterSeller} handleFilterSeller={() => setHasFilterSeller(prev => !prev)} />
          <ProductTabs memo={product?.productMaster?.Memo} noneEffectiveParameter={isEffectiveInPriceProductParameter(product?.productParameter, false)} />
        </div>
        {
          bestSeller && (
            <div className="hidden md:block w-auto w-12/12 lg:w-3/12">
              <SingleCardSeller seller={bestSeller} />
            </div>
          )
        }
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
