import { getFilters } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import Select from '../select/Select';

const FromCreator = ({
  productId,
  businessId,
  value,
  onChange,
  isEffectiveInPrice = false
}) => {
  const { data: filters, refetch } = useFetch(getFilters, {
    productId
  });

  const selectedValue = (items) => {
    return value?.find((v) => items?.map((item) => item.ID).includes(v));
  };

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
                  onClick={(e) => {
                    onChange({
                      values: items,
                      id: +e.target.value,
                      typeInput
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
