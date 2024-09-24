'use client';
import { getProduct } from '@/api/endpoint';
import Breadcrumb from '@/components/common/Breadcrumb';
import SelectFilter from '@/components/filters/SelectFilter';
import BestSeller from '@/components/product/BestSeller';
import ProductGalleries from '@/components/product/ProductGalleries';
import ProductTabs from '@/components/product/ProductTabs';
import Seller from '@/components/product/Seller';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Store() {
  const { productId } = useParams();
  const [product, setProduct] = useState();

  const [productListParam, setProductListParam] = useState([]);

  useEffect(() => {
    (async () => {
      const productData = await getProduct({
        ProductID: productId
      });
      setProduct(productData);
    })();
  }, [productId]);

  console.log({ productListParam });

  const isEffectiveInPriceProductParameter = (isEffective) => {
    return product?.ProductParameter?.filter(
      ({ EffectiveInPrice }) => EffectiveInPrice === isEffective
    )
  }

  const seller = () => {
    const sellectedIds = productListParam.map(({ id }) => id);
    const bestMatchedSeller = product?.SellerDetail?.filter(({ ArrayParametrID }) => sellectedIds.includes(ArrayParametrID));
    return bestMatchedSeller;
  }

  useEffect(() => {
    console.log(seller())
  }, [productListParam])

  return (
    <div className="w-11/12 lg:w-10/12 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-9/12">
          <div className='w-12/12 flex flex-row gap-4'>
            <div className="w-4/12 lg:w-3/12 flex justify-center">
              <ProductGalleries main={product?.ProductMaster?.MainPhotoLink} />
            </div>
            <div className="w-8/12 lg:w-8/12 flex flex-col gap-y-4">
              <div className="w-12/12 lg:w-3/12">
                <Breadcrumb />
              </div>
              <div className="gap-4 text-base">
                <h1 className="text-xl lg:text-2xl text-gray-800 text-center lg:text-right">
                  {product?.ProductMaster?.Name}
                </h1>
                <p className="text-gray-600 text-center lg:text-right mt-1 text-sm">
                  کد محصول:
                  {product?.ProductMaster?.ID}
                </p>
              </div>
              <div className="flex gap-2">
                <p className="text-center lg:text-right text-gray-600">وضعیت:</p>
                <p className="text-green-600 text-center lg:text-right">موجود</p>
              </div>
              <div className="flex items-center justify-start py-5 border-y-2 border-gray-100 gap-2">
                {/* <ColorFilter
              title=""21
              items={items}
              handleProductListParam={handleProductListParam}
              productListParam={productListParam}
              /> */}
                {isEffectiveInPriceProductParameter(true)?.filter(
                  ({ EffectiveInPrice }) => EffectiveInPrice
                ).map(
                  ({ Title, SetDetail }, index) => (
                    <SelectFilter
                      key={index}
                      title={Title}
                      items={SetDetail}
                      handleItems={(title, id) => {
                        const obj = {
                          title, id
                        }
                        setProductListParam((prev) => {
                          const index = prev.findIndex(item => item.title === title);

                          if (index !== -1) {
                            // Update existing item
                            return [
                              ...prev.slice(0, index),
                              { ...prev[index], ...obj },
                              ...prev.slice(index + 1)
                            ];
                          } else {
                            // Add new item if not found
                            return [...prev, { ...obj, id }];
                          }
                        });
                      }
                      }
                    />
                  )
                )}
              </div>
            </div>
          </div>
          <div className="w-12/12 py-4 overflow-x-auto mt-2">
            <Seller sellers={product?.SellerDetail} />
          </div>
          <ProductTabs memo={product?.ProductMaster?.Memo} noneEffectiveParameter={isEffectiveInPriceProductParameter(false)} />
        </div>
        <div className="w-12/12 lg:w-3/12 flex justify-center">
          <BestSeller />
        </div>
      </div>
    </div>
  );
}
function async() {
  throw new Error('Function not implemented.');
}
