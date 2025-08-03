import CloseIcon from '@/components/base/icons/CloseIcon';
import OpenIcon from '@/components/base/icons/OpenIcon';
import { useState } from 'react';

const SortFilterProduct = ({
  mainTitle = 'مرتب بر اساس',
  productsFilter: { byPrice },
  handleProductsFilter
}) => {
  const [isOpen, setOpen] = useState(false);

  const sortItems = [
    {
      key: 'byPrice',
      name: 'بر اساس قیمت',
      value: byPrice
    }
  ];

  return (
    <div className="mb-3">
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white text-gray-400"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="text-sm font-extrabold text-gray-900">
            {mainTitle}
          </span>
          <span className="flex items-center text-gray-900">
            {!isOpen ? <OpenIcon /> : <CloseIcon />}
          </span>
        </button>
      </h3>
      {isOpen && (
        <ul
          role="list"
          className="font-medium text-sm text-gray-900 gap-1 flex flex-col"
        >
          {sortItems.map(({ key, name, value }) => (
            <li
              className="cursor-pointer"
              onClick={() => handleProductsFilter(key, !value)}
              key={key}
            >
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SortFilterProduct;
