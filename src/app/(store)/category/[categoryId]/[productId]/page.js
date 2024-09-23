'use client';
import { getProduct } from '@/api/endpoint';
import Breadcrumb from '@/components/common/Breadcrumb';
import SelectFilter from '@/components/filters/SelectFilter';
import BestSeller from '@/components/single-product/BestSeller';
import ProductGalleries from '@/components/single-product/ProductGalleries';
import ProductTabs from '@/components/single-product/ProductTabs';
import Seller from '@/components/single-product/Seller';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Store() {
  const { productId } = useParams();
  const [product, setProduct] = useState();

  const [productListParam, setProductListParam] = useState([]);

  console.log(productListParam)
1
  useEffect(() => {
    (async () => {
      const productData = await getProduct({
        ProductID: productId
      });
      setProduct(productData);
    })();
  }, [productId]);

  return (
    <div className="w-11/12 lg:w-11/17 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="w-12/12 lg:w-3/12">
        <Breadcrumb />
      </div>
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-2/12 flex justify-center">
          <ProductGalleries main={product?.ProductMaster?.MainPhotoLink} />
        </div>
        <div className="w-12/12 lg:w-8/12">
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
            {product?.ProductParameter?.filter(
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
                    setProductListParam((prev) => [
                      ...prev,
                      {
                        ...obj,
                        id: id
                      }
                    ])
                  }
                  }
                />
              )
            )}
          </div>
        </div>
        <div className="w-12/12 lg:w-2/12 flex justify-center">
          <BestSeller />
        </div>
      </div>
      <div className="py-4 overflow-x-auto mt-2">
        <Seller sellers={product?.SellerDetail} />
      </div>
      <ProductTabs />
    </div>
  );
}
function async() {
  throw new Error('Function not implemented.');
}
