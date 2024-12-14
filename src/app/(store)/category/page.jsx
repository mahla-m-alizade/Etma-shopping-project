'use client';

import { getGroups } from '@/api/endpoint';
import ProductSlider from '@/components/pages/product/ProductSlider';
import useFetchOnce from '@/hooks/useFetch';
import { useSharedValues } from '@/hooks/useSharedValues';

export default function Store() {
  const { businessId } = useSharedValues();
  const { data: groups } = useFetchOnce(getGroups, { businessId });

  return (
    <div className="flex flex-col justify-center mx-4 md:mx-44">
      <div className="w-full">
        <div className="flex items-baseline justify-between border-b border-gray-200 md:pb-6 md:pt-12 pt-8">
          <h1 className="text-lg md:text-2xl font-bold tracking-tight text-cyan-800 mt-0">
            گروه
          </h1>
        </div>
        <div className="mt-4">
          {groups?.map(({ Name, ProductGroup }) => (
            <ProductSlider
              title={Name}
              productGroup={ProductGroup}
              key={Name}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
