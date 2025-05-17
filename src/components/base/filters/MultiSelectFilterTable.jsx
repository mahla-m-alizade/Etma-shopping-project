'use client';

import { useState, useRef, useEffect } from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { IoClose } from 'react-icons/io5';

export default function MultiSelectFilterTable({
  label,
  options = [],
  selectedValues = [],
  onChange
}) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const ref = useRef(null);

  const toggleOption = (option) => {
    const newValues = selectedValues?.includes(option)
      ? selectedValues?.filter((v) => v !== option)
      : [...selectedValues, option];
    onChange(newValues);
  };

  const handleClickOutside = (e) => {
    if (ref.current && !ref.current.contains(e.target)) {
      setOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options?.filter((o) =>
    o.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <div className="relative w-full sm:w-64" ref={ref}>
      <div
        onClick={() => setOpen(!open)}
        className="px-3 py-2 border border-gray-300 bg-white rounded-lg cursor-pointer flex justify-between items-center"
      >
        <div className="flex flex-wrap gap-1 items-center w-full">
          {selectedValues?.length > 0 ? (
            selectedValues?.map((val) => (
              <span
                key={val}
                className="bg-gray-100 flex justify-between  text-xs rounded-md  items-center px-2 py-1 my-0 w-fit gap-1.5"
              >
                {val}
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleOption(val);
                  }}
                >
                  <IoClose size={12} className="" />
                </div>
              </span>
            ))
          ) : (
            <span className="text-gray-400 text-sm">{`انتخاب ${label}`}</span>
          )}
        </div>
        <IoIosArrowDown
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
          size={16}
        />
      </div>

      {open && (
        <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-md max-h-60 overflow-y-auto">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="جستجو..."
            className="w-11/12 flex justify-center mx-auto my-1.5 px-3 py-2 text-sm border border-gray-100 rounded-lg focus:outline-none focus:ring-indigo-300"
          />
          <ul className="max-h-48 overflow-y-auto">
            {filteredOptions?.length === 0 ? (
              <li className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100  z-50">
                ایتمی یافت نشد
              </li>
            ) : (
              filteredOptions?.map((option, i) => (
                <li
                  key={i}
                  onClick={() => toggleOption(option)}
                  className={`px-3 py-2 text-sm cursor-pointer hover:bg-gray-100  z-50 ${
                    selectedValues.includes(option) ? 'bg-gray-100 ' : ''
                  }`}
                >
                  {option}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
