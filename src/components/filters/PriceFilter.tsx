import { useState } from 'react';

const PriceFilter = ({
  mainTitle = 'قیمت',
  minPrice,
  maxPrice,
  handleMinPrice,
  handleMaxPrice
}: any) => {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="border-t border-gray-200 pb-4">
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white pt-3  text-gray-700"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
        >
          <span className="text-sm font-extrabold">{mainTitle}</span>
        </button>
      </h3>
      <div className="pt-2 flex gap-4 text-gray-500">
        <div className="flex-1 gap-y-1">
          <div className="font-bold text-xs mb-1">قیمت تا</div>
          <div>
            <input
              type="text"
              id="first_name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm block w-full p-2.5"
              value={minPrice}
              placeholder={`از 0 تومان`}
              onChange={(e) => {
                console.log(e.target.value);
                handleMinPrice(e.target.value);
              }}
            />
          </div>
        </div>
        <div className="flex-1 gap-y-1">
          <div className="font-bold text-xs mb-1">قیمت تا</div>
          <div>
            <input
              type="text"
              id="first_name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm block w-full p-2.5"
              value={maxPrice}
              placeholder={`تا - تومان`}
              onChange={(e) => {
                handleMaxPrice(e.target.value);
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceFilter;
