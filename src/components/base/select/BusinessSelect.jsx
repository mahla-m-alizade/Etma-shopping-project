import { getBusiness } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { useEffect, useRef, useState } from 'react';
import { HiChevronDown } from 'react-icons/hi';

const BusinessSelect = ({
  title,
  value,
  error,
  handleChangeValue,
  required
}) => {
  const { data: businessList } = useFetch(getBusiness);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (businessList?.length && !value) {
      handleChangeValue(businessList[0].id);
    }
  }, [businessList, value, handleChangeValue]);

  // Close dropdown when clicking outside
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

  return (
    <div className="text-right relative w-full" ref={dropdownRef}>
      <div className="flex justify-between">
        <label className="text-base font-semibold text-gray-900 flex gap-1">
          <span>{title}</span>
          {required && <span className="text-red-600">*</span>}
        </label>
        <p className="text-primary text-xs">{error}</p>
      </div>
      <div className="mt-2 relative">
        <div
          className="bg-gray-50 text-gray-900 w-full rounded-md border-2 px-4 py-2 cursor-pointer flex justify-between items-center"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>
            {businessList?.find((item) => item.id === value)?.title ||
              'انتخاب کنید'}
          </span>
          <span>
            <HiChevronDown
              className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </span>
        </div>
        {isOpen && businessList && (
          <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-2 p-2 z-50">
            {businessList.map(({ title, id }) => (
              <div
                key={id}
                className="p-2 cursor-pointer hover:bg-gray-100 flex justify-between"
                onClick={() => {
                  handleChangeValue(id);
                  setIsOpen(false);
                }}
              >
                <span>{title}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BusinessSelect;
