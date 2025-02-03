'use client';
import { getCategories } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { categorySlice } from '@/utils/utils';
import { useEffect, useState } from 'react';
import { FaMinus, FaPlus } from 'react-icons/fa';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';

const CategorySelect = ({ title, id, error, handleChangeValue, required }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState([null, null, null]);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, { businessId });

  useEffect(() => {
    setSelectedValues([null, null, null]);
  }, [categoryList]);

  const handleCategoryClick = (selectedId, level) => {
    setSelectedValues((prev) => {
      const updatedValues = [...prev];
      updatedValues[level] =
        updatedValues[level] === selectedId ? null : selectedId;
      if (level < 2) updatedValues[level + 1] = null;
      return updatedValues;
    });
  };

  return (
    <div className="text-right">
      <div className="relative w-full gap-4">
        <div className="flex justify-between">
          <label className="text-base font-semibold text-gray-900 flex gap-1">
            <span>{title}</span>
            {required && <span className="text-red-600">*</span>}
          </label>
          <p className="text-red-600 text-xs font-semibold">
            {error ||
              (!categoryList &&
                'امکان تعریف محصول برای این کسب و کار وجود ندارد')}
          </p>
        </div>
        <div className="mt-2 relative">
          <div
            className="bg-gray-50 text-gray-900 w-full rounded-md border-2 px-4 py-2 cursor-pointer flex justify-between items-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span>
              {selectedValues[2]
                ? categoryList?.find(
                    (category) => category.id === selectedValues[2]
                  )?.title || 'انتخاب کنید'
                : 'انتخاب کنید'}
            </span>
            <span>{isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}</span>
          </div>
          {isOpen && categoryList && (
            <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-2 p-2 max-h-60 overflow-auto z-50">
              {/* Level 1 */}
              {categorySlice(categoryList, 1, 0).map(({ title, id }) => (
                <div
                  key={id}
                  className="flex items-center justify-between cursor-pointer p-2"
                  onClick={() => handleCategoryClick(id, 0)}
                >
                  <span>{title}</span>
                  <span>
                    {selectedValues[0] === id ? <FaMinus /> : <FaPlus />}
                  </span>
                </div>
              ))}

              {/* Level 2 */}
              {selectedValues[0] &&
                categorySlice(categoryList, 2, selectedValues[0]).map(
                  ({ title, id }) => (
                    <div
                      key={id}
                      className="flex items-center justify-between pl-4 cursor-pointer p-2"
                      onClick={() => handleCategoryClick(id, 1)}
                    >
                      <span>{title}</span>
                      <span>
                        {selectedValues[1] === id ? <FaMinus /> : <FaPlus />}
                      </span>
                    </div>
                  )
                )}

              {/* Level 3 */}
              {selectedValues[1] &&
                categorySlice(categoryList, 3, selectedValues[1]).map(
                  ({ title, id }) => (
                    <div
                      key={id}
                      className="flex items-center justify-between pl-8 cursor-pointer p-2"
                      onClick={() => {
                        handleChangeValue(id);
                        setIsOpen(false);
                      }}
                    >
                      <span>{title}</span>
                    </div>
                  )
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategorySelect;
