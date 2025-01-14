'use client';
import { getGroups } from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import ProductSlider from '@/components/pages/product/ProductSlider';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';

export default function Store() {
  const { value: businessId } = usePersistentState('businessId');
  const { data: groups, loading } = useFetch(getGroups, { businessId });

  return (
    <div className="flex flex-col justify-center mx-4 md:mx-44">
      <div className="w-full">
        <div className="flex items-baseline justify-between border-b border-gray-200 md:pb-6 md:pt-12 pt-8">
          <h1 className="tracking-tight text-primary mt-0 mb-2 text-3xl">
            {' '}
            {loading ? <BoxLoader width="text" variant="text" /> : 'گروه'}{' '}
          </h1>
        </div>
        <div className="mt-4">
          {groups?.map(({ Name, ProductGroup }) => (
            <ProductSlider
              title={Name}
              productGroup={ProductGroup}
              key={Name}
              loading={loading}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
