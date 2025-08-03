import { getCategories } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { categorySlice } from '@/utils/utils';
import { useEffect, useRef, useState } from 'react';
import { FaCircle, FaMinus, FaPlus } from 'react-icons/fa';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';

const CategorySelect = ({
  title,
  id,
  businessId,
  error,
  onChange,
  disabled,
  required
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState([null, null, null]);
  const { data: categoryList, refetch } = useFetch(getCategories, {
    businessId
  });

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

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

  useEffect(() => {
    refetch();
    setIsOpen(false);
  }, [businessId]);

  return (
    <div className="text-right" ref={dropdownRef}>
      <div className="relative w-full gap-4">
        <div className="flex justify-between">
          <label className="text-base font-semibold text-gray-900 flex gap-1">
            <span>{title}</span>
            {required && <span className="text-red-500 text-xs">*</span>}
          </label>
          <p className="text-red-500 text-xs font-semibold">
            {error ||
              (!categoryList &&
                'امکان تعریف محصول برای این کسب و کار وجود ندارد')}
          </p>
        </div>
        <div className="mt-2 relative">
          <div
            className={`text-gray-900 w-full rounded-md border-2 px-4 py-2 cursor-pointer flex justify-between items-center h-12 ${disabled || !categoryList ? 'bg-gray-200' : 'bg-gray-50'}`}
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
          {!disabled && isOpen && categoryList && (
            <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-2 p-2 max-h-60 overflow-auto z-40">
              {categorySlice(categoryList, 1, 0).map(
                ({ title: titleOne, id: idOne }) => (
                  <div className="flex flex-col w-full" key={idOne}>
                    <div
                      className="flex items-center justify-start gap-2 cursor-pointer p-2 w-full"
                      onClick={() => handleCategoryClick(idOne, 0)}
                    >
                      <span>
                        {selectedValues[0] === idOne ? (
                          <FaMinus size={12} />
                        ) : (
                          <FaPlus size={12} />
                        )}
                      </span>
                      <span>{titleOne}</span>
                    </div>
                    <div className="w-fit mr-6">
                      {selectedValues[0] === idOne &&
                        categorySlice(categoryList, 2, selectedValues[0]).map(
                          ({ title: titleTwo, id: idTwo }) => (
                            <div key={idTwo} className="flex flex-col">
                              <div
                                className="flex items-center justify-start gap-2 cursor-pointer p-2 w-full"
                                onClick={() => handleCategoryClick(idTwo, 1)}
                              >
                                <span>
                                  {selectedValues[1] === idTwo ? (
                                    <FaMinus size={12} />
                                  ) : (
                                    <FaPlus size={12} />
                                  )}
                                </span>
                                <span>{titleTwo}</span>
                              </div>
                              <div className="w-fit mr-8">
                                {selectedValues[1] === idTwo &&
                                  categorySlice(
                                    categoryList,
                                    3,
                                    selectedValues[1]
                                  ).map(
                                    ({ title: titleThree, id: idThree }) => (
                                      <div
                                        key={idThree}
                                        className="flex items-center justify-start pl-8 gap-2 cursor-pointer p-2"
                                        onClick={() => {
                                          onChange(idThree);
                                          handleCategoryClick(idThree, 2);
                                          setIsOpen(false);
                                        }}
                                      >
                                        <span>
                                          <FaCircle size={4} />
                                        </span>
                                        <span>{titleThree}</span>
                                      </div>
                                    )
                                  )}
                              </div>
                            </div>
                          )
                        )}
                    </div>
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
