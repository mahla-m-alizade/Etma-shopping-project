'use client';
import { getGroups } from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import PromotionalSlider from '@/components/pages/Banners/PromotionalSlider';
import CategoryLoading from '@/components/pages/category/CategoryLoading';
import ProductSlider from '@/components/pages/product/ProductSlider';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import img from '../../../../public/images/banner/502ec1850193a85f1571772ccaf185481d0771a3_1740982725.webp'

const ImagesBanner = [
  { id: 1, src: img },
  { id: 2, src: img },
  { id: 3, src: img },
  { id: 4, src: img },

]



export default function Store() {

  const { value: businessId } = usePersistentState('businessId') || {};
  const { data: groups, loading } = useFetch(getGroups, { businessId });

  return (
    <div className="flex flex-col justify-center w-full">
      <div className="">
        <PromotionalSlider ImagesBanner={ImagesBanner} />
      </div>
      <div className="mx-auto w-11/12">
        <div className="flex items-baseline justify-between border-b border-gray-200 md:pb-6 md:pt-12 pt-8">
          <h1 className="tracking-tight text-primary mt-0 mb-2 text-3xl">
            {loading ? <BoxLoader className="h-14 w-64" /> : 'گروه'}
          </h1>
        </div>

        <div className="mt-4 flex justify-center flex-col items-center">
          {loading ? (
            <CategoryLoading />
          ) : groups?.length > 0 ? (
            groups?.map(({ Name, ProductGroup }) => (
              <ProductSlider
                title={Name}
                productGroup={ProductGroup}
                key={Name}
              />
            ))
          ) : (
            <p className="text-gray-500">هیچ گروهی یافت نشد.</p>
          )}
        </div>
      </div>
    </div>
  );
}
