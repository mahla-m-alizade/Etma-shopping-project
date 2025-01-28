'use client';
import { getProduct } from '@/api/apis';
import Breadcrumb from '@/components/base/breadcrumb/Breadcrumb';
import ProductLoading from '@/components/base/loaders/ProductLoading';
import BestSeller from '@/components/pages/product/BestSeller';
import ProductDescription from '@/components/pages/product/ProductDescription';
import ProductDetailGrid from '@/components/pages/product/ProductDetailGrid';
import ProductFilter from '@/components/pages/product/ProductFilter';
import ProductGalleries from '@/components/pages/product/ProductGalleries';
import ProductInfo from '@/components/pages/product/ProductInfo';
import ProductRelatedDesktop from '@/components/pages/product/ProductRelatedDesktop';
import ProductRelated from '@/components/pages/product/ProductRelatedDesktop';
import ProductRelatedMobile from '@/components/pages/product/ProductRelatedMobile';
import ProductTabs from '@/components/pages/product/ProductTabs';
import Sellers from '@/components/pages/product/Sellers';
import ShoppingFacilities from '@/components/pages/product/ShoppingFacilities';
import RoutesMain from '@/components/pages/singleProduct/RoutesMain/RoutesMain';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { isEffectiveInPriceProductParameter } from '@/utils/utils';
import { useParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import ShoppingImage from '../../../../../../public/images/brand/images.jpg'



export default function Store() {
  const { productId } = useParams();
  const { value: businessId } = usePersistentState('businessId');
  const { data: product, loading } = useFetch(getProduct, {
    productId,
    businessId
  });
  const [productsFilter, setProductsFilter] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [hasFilterSeller, setHasFilterSeller] = useState(true);


  useMemo(() => {
    const selectedIds = productsFilter
      .filter(({ id }) => id !== 0)
      .map(({ id }) => id);
    const filteredSellers = product?.sellerDetail?.filter(
      ({ ArrayParametrID: ArrayParameterID }) => {
        if (!hasFilterSeller) return true;

        const parsedArray = JSON.parse(ArrayParameterID);
        return selectedIds.length === 1
          ? parsedArray.includes(selectedIds[0])
          : parsedArray.every((val) => selectedIds.includes(val));
      }
    );
    setSellers(filteredSellers);
  }, [productsFilter, product, hasFilterSeller]);



  return (
    <>
      {
        loading ? <ProductLoading /> : (
          <div className="w-12/12  mx-2 flex flex-col justify-center  mt-5 md:mt-6 min-h-96 mb-20">
            <RoutesMain />
            <div className="flex flex-col lg:flex-row gap-4 mt-8 mx-6">
              <div className="w-12/12 lg:w-9/12">
                <div className="w-12/12 flex flex-col lg:flex-row gap-4">
                  <div className="w-full lg:w-4/12 flex flex-col items-center h-auto text-center">
                    <ProductGalleries
                      main={product?.productMaster?.MainPhotoLink}
                    />
                  </div>
                  <div className="w-full lg:w-8/12 flex flex-col gap-y-4">
                    <Breadcrumb />
                    <ProductInfo
                      name={product?.productMaster?.Name}
                      id={product?.productMaster?.ID}
                      isAvailable={product?.sellerDetail?.length && sellers?.length > 0}
                    />
                    <ProductFilter
                      product={product}
                      productsFilter={productsFilter}
                      handleFilter={(items) => setProductsFilter(items)}
                    />
                    <ProductDetailGrid
                      noneEffectiveParameter={isEffectiveInPriceProductParameter(
                        product?.productParameter,
                        false
                      )}
                    />
                    {/* <ProductDescription description={product?.productMaster?.Memo} /> */}
                  </div>
                </div>
                <Sellers
                  // main={product?.productMaster?.MainPhotoLink}
                  main={ShoppingImage}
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
              {sellers?.length > 0 && (
                <BestSeller
                  // main={product?.productMaster?.MainPhotoLink}  need data from back for shopping
                  main={ShoppingImage}
                  bestSeller={sellers?.[0]}
                  sellers={sellers}

                />
              )}
            </div>
            <ShoppingFacilities />
            <ProductRelatedDesktop product={product} />
            <ProductRelatedMobile product={product} />
          </div>
        )
      }
    </>
  );
}
function async() {
  throw new Error('Function not implemented.');
}
