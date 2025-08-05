'use client';
import { getProduct } from '@/api/apis';
import Breadcrumb from '@/components/base/breadcrumb/Breadcrumb';
import ProductLoading from '@/components/base/loaders/ProductLoading';
import BestSeller from '@/components/pages/product/BestSeller';
import ProductDetailGrid from '@/components/pages/product/ProductDetailGrid';
import ProductFilter from '@/components/pages/product/ProductFilter';
import ProductGalleries from '@/components/pages/product/ProductGalleries';
import ProductInfo from '@/components/pages/product/ProductInfo';
import ProductRelatedDesktop from '@/components/pages/product/ProductRelatedDesktop';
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
import NotFoundProduct from './NotFoundProduct';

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

  // Helper function to get selected filter IDs
  const getSelectedFilterIds = (filters) => {
    return filters.filter(({ id }) => id !== 0).map(({ id }) => id);
  };

  // Helper function to check if seller matches selected filters
  const isSellerMatchingFilters = (sellerArrayParametrID, selectedIds) => {
    if (selectedIds.length === 0) return true;

    try {
      const parsedArray = JSON.parse(sellerArrayParametrID);

      if (selectedIds.length === 1) {
        return parsedArray.includes(selectedIds[0]);
      }

      return parsedArray.every((val) => selectedIds.includes(val));
    } catch (error) {
      console.error('Error parsing ArrayParametrID:', error);
      return false;
    }
  };

  // Filter sellers based on selected product filters
  useMemo(() => {
    if (!hasFilterSeller) {
      setSellers(product?.sellerDetail || []);
      return;
    }

    const selectedIds = getSelectedFilterIds(productsFilter);
    const filteredSellers =
      product?.sellerDetail?.filter((seller) =>
        isSellerMatchingFilters(seller.ArrayParametrID, selectedIds)
      ) || [];

    setSellers(filteredSellers);
  }, [productsFilter, product, hasFilterSeller]);

  return (
    <>
      {loading ? (
        <ProductLoading />
      ) : product?.productMaster ? (
        <div className="w-12/12  mx-2 flex flex-col justify-center  mt-5 md:mt-6 min-h-96 mb-20">
          <RoutesMain />
          <div className="flex flex-col lg:flex-row gap-4 mt-8 mx-6">
            <div className="w-12/12 lg:w-9/12">
              <div className="w-12/12 flex flex-col lg:flex-row gap-4">
                <div className="w-full lg:w-4/12 flex flex-col items-center h-auto text-center">
                  <ProductGalleries
                    main={
                      product?.productMaster?.MainPhotoLink ||
                      'https://static.etma.ir/UserFiles/etmashop/Images/Product/202404200905302942.png?w=632&h=632'
                    }
                  />
                </div>
                <div className="w-full lg:w-8/12 flex flex-col gap-y-4">
                  <Breadcrumb />
                  <ProductInfo
                    name={product?.productMaster?.Name}
                    id={product?.productMaster?.ID}
                    isAvailable={
                      product?.sellerDetail?.length && sellers?.length > 0
                    }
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
                </div>
              </div>
              <Sellers
                main={`/images/brand/images.jpg`}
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
                main={`/images/brand/images.jpg`}
                bestSeller={sellers?.[0]}
                sellers={sellers}
              />
            )}
          </div>
          <ShoppingFacilities
            background="bg-gray-50  pt-7 pb-7 lg:mt-3"
            shadow="shadow-lg"
            textColor="text-gray-400"
            className="justify-around"
            flex="flex-col md:flex-row"
          />
          <ProductRelatedDesktop product={product} />
          <ProductRelatedMobile product={product} />
        </div>
      ) : (
        <NotFoundProduct />
      )}
    </>
  );
}
