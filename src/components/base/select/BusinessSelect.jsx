import { getBusiness } from '@/api/endpoint';
import useFetchOnce from '@/hooks/useFetch';
import { useEffect } from 'react';
import { ChevronDownIcon } from "@heroicons/react/20/solid";




const BusinessSelect = ({
  title,
  value,
  error,
  handleChangeValue,
  required
}) => {
  const { data: businessList } = useFetchOnce(getBusiness);

  useEffect(() => {
    if (businessList.length && !value) {
      handleChangeValue(result[0].id);
    }
  }, [businessList]);

  return (
    <div className="text-right">
      <div className="flex flex-row justify-between">
        <label
          htmlFor="business"
          className="text-sm font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{title}</span>
          <span className="text-primary">{required && '*'}</span>
        </label>
        <p className="text-primary text-xs">{error}</p>
      </div>
      <div className={`relative w-full mt-2 flex flex-row gap-4`}>
        <select
          className={`rounded border appearance-none border-gray-200 py-2 focus:outline-none focus:border-primary pl-2 pr-8 font-medium text-sm text-gray-600 w-full`}
          value={value}
          onChange={(e) => {
            handleChangeValue(e.target.value);
          }}
        >
          {businessList?.map(({ title, id }) => (
            <option value={id} key={id}>
              {title}
            </option>
          ))}
        </select>
        <span className="absolute right-0 top-0 h-full w-10 text-center text-gray-600 pointer-events-none flex items-center justify-center">
          <ChevronDownIcon className="w-4 h-4" />

        </span>
      </div>
    </div>
  );
};

export default BusinessSelect;
