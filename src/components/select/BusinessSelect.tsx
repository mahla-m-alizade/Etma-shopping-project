import { getBusiness } from '@/api/endpoint';
import { Option, Select } from '@material-tailwind/react';
import { useEffect, useState } from 'react';

const BusinessSelect = ({ title, value, onClick }) => {
  const [businessList, setBusinessList] = useState([]);

  useEffect(() => {
    (async () => {
      const result = await getBusiness();
      setBusinessList(result);
    })();
  }, []);

  console.log(businessList);

  return (
    <div className="text-right gap-4">
      <label
        htmlFor="select"
        className="text-sm font-semibold text-gray-900 w-full"
      >
        {title}
      </label>
      <div className={`relative w-full`}>
        <Select
          // className={`rounded border appearance-none border-gray-200 py-1 focus:outline-none focus:border-red-500 pl-2 pr-8 font-medium text-sm text-gray-600 w-full`}
          onClick={onClick}
          value={value}
        >
          {businessList?.map(({ title, id }: any) => (
            <Option value={id} key={id}>
              {title}
            </Option>
          ))}
        </Select>
      </div>
    </div>
  );
};

export default BusinessSelect;
