import { getFilters } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import Select from '../select/Select';
import { useState } from 'react';

const FromCreator = ({
  productId,
  info,
  handleInfo,
  isEffectiveInPrice = false
}) => {
  const [id, selectedId] = useState();
  const { data: filters } = useFetch(getFilters, {
    productId
  });

  return (
    <div className="flex-1 flex flex-col gap-y-4 w-full">
      {filters
        ?.filter(
          ({ effectiveInPrice }) => effectiveInPrice === isEffectiveInPrice
        )
        .map((parameter) => {
          return (
            <div
              className="flex flex-row gap-4 justify-center w-full"
              key={parameter.id}
            >
              <div className="w-full">
                <Select
                  title={parameter.title}
                  items={parameter.items}
                  required={!!parameter.isNecessary}
                  value={parameter.items?.[0]?.ID || id}
                  onClick={(e) => {
                    handleInfo({
                      ...parameter,
                      value: e.target.value
                    });
                    selectedId(e.target.value);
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
