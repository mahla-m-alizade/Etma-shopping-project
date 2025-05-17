'use client';

import { useState, useRef, useEffect } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import MultiSelectFilterTable from '../filters/MultiSelectFilterTable';

export default function TableFilter({
  filtersConfig,
  filters,
  setFilterValue,
  selectOptionsMap
}) {
  const [openKey, setOpenKey] = useState(null);
  const [searchValues, setSearchValues] = useState({});

  const handleSearch = (key, value) => {
    setSearchValues((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelect = (key, value) => {
    setFilterValue(key, value);
    setOpenKey(null);
    setSearchValues((prev) => ({ ...prev, [key]: '' }));
  };

  const wrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpenKey(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="flex flex-wrap gap-4 mb-4" ref={wrapperRef}>
      {filtersConfig?.map(({ type, key, label, placeholder }) => {
        const value = filters[key] || '';
        const search = searchValues[key] || '';
        const options = selectOptionsMap[key] || [];

        if (type === 'text') {
          return (
            <input
              key={key}
              type="text"
              value={value}
              onChange={(e) => setFilterValue(key, e.target.value)}
              placeholder={placeholder || ''}
              className="px-3 py-1.5 border border-gray-300 bg-white rounded-lg w-full sm:w-64 placeholder:text-gray-400 placeholder:text-sm focus:ring-indigo-300"
            />
          );
        }

        if (type === 'multi-select') {
          return (
            <MultiSelectFilterTable
              key={key}
              label={label}
              options={options || []}
              selectedValues={filters[key] || []}
              onChange={(newVals) => setFilterValue(key, newVals)}
            />
          );
        }

        if (type === 'select') {
          const filteredOptions = options.filter((o) =>
            o.toLowerCase().includes(search.toLowerCase())
          );

          return (
            <div key={key} className="relative w-full sm:w-64">
              <button
                onClick={() =>
                  setOpenKey((prev) => (prev === key ? null : key))
                }
                className="px-3 py-2 border border-gray-300 bg-white rounded-lg w-full text-right text-sm flex justify-between items-center"
              >
                {value || `همه ${label}‌ها`}
                <IoIosArrowDown
                  className={`transition-transform ${
                    openKey === key ? 'rotate-180' : ''
                  }`}
                  size={16}
                />
              </button>

              {openKey === key && (
                <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-md max-h-60 overflow-y-auto">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => handleSearch(key, e.target.value)}
                    placeholder="جستجو..."
                    className="w-full px-3 py-2 text-sm border-b border-gray-100 focus:outline-none"
                  />
                  <ul className="max-h-48 overflow-y-auto">
                    <li
                      key="all"
                      onClick={() => handleSelect(key, '')}
                      className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100"
                    >
                      همه {label}‌ها
                    </li>
                    {filteredOptions.map((option, i) => (
                      <li
                        key={i}
                        onClick={() => handleSelect(key, option)}
                        className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100"
                      >
                        {option}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
