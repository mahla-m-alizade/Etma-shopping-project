import { useState } from 'react';

const ProductTypeSelect = ({ title, value, onClick }) => {
  const [productTypeList] = useState([
    {
      title: 'خدماتی',
      id: 1
    },
    {
      title: 'کالا',
      id: 2
    }
  ]);

  return (
    <div className="text-right gap-4">
      <label
        htmlFor="select"
        className="text-sm font-semibold text-gray-900 w-full"
      >
        {title}
      </label>
      <div className={`relative w-full mt-2`}>
        <select
          className={`rounded border appearance-none border-gray-200 py-2 focus:outline-none focus:border-red-500 pl-2 pr-8 font-medium text-sm text-gray-600 w-full`}
          onClick={onClick}
          value={value}
        >
          {productTypeList?.map(({ title, id }: any) => (
            <option className="py-1" value={id} key={id}>
              {title}
            </option>
          ))}
        </select>
        <span className="absolute right-0 top-0 h-full w-10 text-center text-gray-600 pointer-events-none flex items-center justify-center">
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            className="w-4 h-4"
            viewBox="0 0 24 24"
          >
            <path d="M6 9l6 6 6-6"></path>
          </svg>
        </span>
      </div>
    </div>
  );
};

export default ProductTypeSelect;
