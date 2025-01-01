'use client';
import { getProduct } from '@/api/endpoint';
import BestSeller from '@/components/base/pages/store/product/BestSeller';
import ProductDescription from '@/components/base/pages/store/product/ProductDescription';
import ProductDetailGrid from '@/components/base/pages/store/product/ProductDetailGrid';
import ProductFilter from '@/components/base/pages/store/product/ProductFilter';
import ProductGalleries from '@/components/base/pages/store/product/ProductGalleries';
import ProductInfo from '@/components/base/pages/store/product/ProductInfo';
import ProductRelated from '@/components/base/pages/store/product/ProductRelated';
import ProductStatus from '@/components/base/pages/store/product/ProductStatus';
import ProductTabs from '@/components/base/pages/store/product/ProductTabs';
import Sellers from '@/components/base/pages/store/product/Sellers';
import ShoppingFacilities from '@/components/base/pages/store/product/ShoppingFacilities';
import Breadcrumb from '@/components/common/breadcrumb/Breadcrumb';
import RoutesMain from '@/components/common/RoutesMain/RoutesMain';
import { useBusinessId } from '@/hooks/useBusinessId';
import useFetchOnce from '@/hooks/useFetch';
import { isEffectiveInPriceProductParameter } from '@/utils/utils';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';




export default function Store() {

  const [loading, setLoading] = useState(true)
  const { productId } = useParams();
  const { businessId } = useBusinessId();

  const { data: product } = useFetchOnce(getProduct, { productId, businessId });
  console.log(product);

  const [productListParam, setProductListParam] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [bestSeller, setBestSellers] = useState();
  const [hasFilterSeller, setHasFilterSeller] = useState(true);

  useEffect(() => {
    const selectedIds = productListParam
      .filter(({ id }) => id !== 0)
      .map(({ id }) => id);
    const filteredSeller = product?.sellerDetail?.filter(
      ({ ArrayParametrID: ArrayParameterID }) => {
        const parsedArray = JSON.parse(ArrayParameterID);
        if (!hasFilterSeller) return true;
        if (selectedIds.length === 1)
          return parsedArray.includes(selectedIds[0]);
        return parsedArray.every((val) => selectedIds.includes(val));
      }
    );
    setSellers(filteredSeller);
    setBestSellers(filteredSeller?.[0]);
    if (product) {
      setLoading(false)
    }
  }, [productListParam, product, hasFilterSeller]);


  return (

    loading ? (
      <div className="w-full">
        <div className="flex justify-center mt-10 ">
          <h1>در حال دریافت اطلاعات  ... </h1>
        </div>
      </div>
    ) : (
      <div className="w-12/12  mx-4 flex flex-col justify-center mt-5 md:mt-6 min-h-96">
        <RoutesMain />
        <div className="flex flex-col lg:flex-row gap-4 mt-8">
          <div className="w-12/12 lg:w-9/12">
            <div className="w-12/12 flex flex-col lg:flex-row gap-4">
              <ProductGalleries main={product?.productMaster?.MainPhotoLink} />
              <div className="w-full lg:w-8/12 flex flex-col gap-y-4">
                <Breadcrumb />
                <ProductInfo
                  name={product?.productMaster?.Name}
                  id={product?.productMaster?.ID}
                  isAvailable={product?.sellerDetail?.length}
                />
                {/* <ProductStatus isAvailable={product?.sellerDetail?.length} /> */}
                <ProductFilter
                  product={product}
                  productListParam={productListParam}
                  handleFilter={(items) => setProductListParam(items)}
                />
                <ProductDetailGrid
                  noneEffectiveParameter={isEffectiveInPriceProductParameter(
                    product?.productParameter,
                    false
                  )} />
                {/* <ProductDescription description={product?.productMaster?.Memo} /> */}
              </div>
            </div>
            <Sellers
              sellers={sellers}
              hasFilterSeller={hasFilterSeller}
              handleFilterSeller={() => setHasFilterSeller((prev) => !prev)}
            />
            <ProductTabs
              memo={product?.productMaster?.Memo}
              description={product?.productMaster?.Memo}
              noneEffectiveParameter={isEffectiveInPriceProductParameter(
                product?.productParameter,
                false
              )}
            />
          </div>
          <BestSeller bestSeller={bestSeller} />
        </div>
        <ShoppingFacilities className="flex  md:block" />
        <ProductRelated product={product} />
      </div>

    )
  );
}
function async() {
  throw new Error('Function not implemented.');
}
