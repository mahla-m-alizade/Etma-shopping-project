import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const Select = ({ title, items, value, onClick, required, error }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  return (
    <div className="text-right gap-4">
      <div className="flex flex-row justify-between">
        <label
          htmlFor="business"
          className="text-sm font-semibold text-gray-900 flex flex-row gap-1"
        >
          <span>{title}</span>
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-primary text-xs">{error}</p>
      </div>
      <div className={`relative w-full mt-2`}>
        <select
          className={`rounded border-2 appearance-none bg-gray-50 text-gray-900 border-gray-200 py-2 focus:outline-none pl-2 pr-8 font-medium text-sm w-full active:border-gray-300 hover:border-gray-300`}
          onChange={(e) => {
            onClick(e);
            setSelectedItem(e.target.value);
          }}
          value={value || selectedItem || items?.[0].id}
        >
          {items?.map(({ title, id }) => (
            <option className="py-1" value={id} key={id}>
              {title}
            </option>
          ))}
        </select>
        <span className="absolute right-0 top-0 h-full w-10 text-center text-gray-600 pointer-events-none flex items-center justify-center">
          <FiChevronDown className="w-4 h-4" />
        </span>
      </div>
    </div>
  );
};

export default Select;
