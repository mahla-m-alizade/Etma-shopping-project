import CloseIcon from '@/components/base/icons/CloseIcon';
import OpenIcon from '@/components/base/icons/OpenIcon';
import { toggleItem } from '@/utils/utils';
import { useState } from 'react';

const MultiSelectFilter = ({
  mainTitle,
  items,
  productsFilter: { selectedItems },
  handleProductsFilter
}) => {
  const [isOpen, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const fuzzySearch = (searchItems, searchValue) => {
    const lowerCaseSearchValue = searchValue.toLowerCase();
    return searchItems.filter((item) => {
      const lowerCaseItem = item.Name.toLowerCase();
      return (
        lowerCaseItem.includes(lowerCaseSearchValue) ||
        lowerCaseItem.startsWith(lowerCaseSearchValue) ||
        lowerCaseItem.endsWith(lowerCaseSearchValue) ||
        fuzzyMatch(lowerCaseItem, lowerCaseSearchValue)
      );
    });
  };

  const fuzzyMatch = (str1, str2) => {
    const str1Array = str1.split('');
    const str2Array = str2.split('');
    let matchCount = 0;
    let consecutiveMatchCount = 0;
    for (let i = 0; i < str1Array.length; i++) {
      for (let j = 0; j < str2Array.length; j++) {
        if (str1Array[i] === str2Array[j]) {
          matchCount++;
          if (i > 0 && j > 0 && str1Array[i - 1] === str2Array[j - 1]) {
            consecutiveMatchCount++;
          }
          break;
        }
      }
    }
    return (
      matchCount / str2Array.length > 0.5 &&
      consecutiveMatchCount / str2Array.length > 0.3
    );
  };

  return (
    <div className={`border-t border-gray-200 ${isOpen ? 'pb-4' : ''}`}>
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white pt-3 text-gray-700"
          aria-controls="filter-section-mobile-0"
          aria-expanded={isOpen}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="text-sm font-extrabold">{mainTitle}</span>
          <span className="flex items-center">
            {!isOpen ? <OpenIcon /> : <CloseIcon />}
          </span>
        </button>
      </h3>
      {isOpen && (
        <div className="pt-2" id="filter-section-mobile-0">
          <div>
            <input
              type="text"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm block w-full p-2.5"
              placeholder={`جستجو بر اساس ${mainTitle}`}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div
            className={`space-y-1 mt-4 max-h-28 ${
              items.length > 3 ? 'overflow-y-scroll' : ''
            }`}
          >
            {fuzzySearch(items, search).map(({ Name, ID }) => (
              <div
                className="flex items-center"
                onClick={() =>
                  handleProductsFilter(
                    'selectedItems',
                    toggleItem(selectedItems, ID)
                  )
                }
                key={ID}
              >
                <input
                  id={`filter-item-${ID}`}
                  name="filter-items"
                  value={Name}
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  checked={selectedItems?.includes(ID)}
                  readOnly
                />
                <label
                  htmlFor={`filter-item-${ID}`}
                  className="mr-3 min-w-0 flex-1 text-gray-900 font-medium text-sm"
                >
                  {Name}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectFilter;
