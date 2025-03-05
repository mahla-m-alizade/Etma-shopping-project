import { getFilters } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { useState } from 'react';
import Select from '../select/Select';

const FromCreator = ({
  productId,
  businessId,
  value,
  onChange,
  isEffectiveInPrice = false
}) => {
  const [id, selectedId] = useState();
  const { data: filters, refetch } = useFetch(getFilters, {
    productId
  });
  console.log({ filters });
  return (
    <div className="flex-1 flex flex-col gap-y-4 w-full">
      {filters
        ?.filter(
          ({ effectiveInPrice }) => effectiveInPrice === isEffectiveInPrice
        )
        ?.map(({ id, title, items, isNecessary, typeInput }, index) => {
          return (
            <div className="flex flex-row gap-4 justify-center w-full" key={id}>
              <div className="w-full">
                <Select
                  title={title}
                  items={items}
                  required={!!isNecessary}
                  value={items?.[0]?.ID || ''}
                  onClick={(e) => {
                    onChange({
                      value: +e.target.value,
                      typeInput,
                      id
                    });
                    refetch();
                  }}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
};
export default FromCreator;
