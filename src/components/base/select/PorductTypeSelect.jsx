import { useEffect, useRef, useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

const ProductTypeSelect = ({
  title,
  value,
  error,
  onChange,
  required,
  disabled
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const productTypeList = [
    { title: 'خدماتی', id: 1 },
    { title: 'کالا', id: 2 }
  ];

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
          {required && <span className="text-red-500 text-xs">*</span>}
        </label>
        <p className="text-red-500 text-xs font-semibold">{error}</p>
      </div>
      <div className="mt-2 relative">
        <div
          className={` text-gray-900 w-full rounded-md border-2 px-4 py-2 cursor-pointer flex justify-between items-center ${disabled ? 'bg-gray-200' : 'bg-gray-50'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>
            {productTypeList.find((item) => item.id === value)?.title ||
              'انتخاب کنید'}
          </span>
          <span>
            <FiChevronDown
              className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          </span>
        </div>
        {!disabled && isOpen && (
          <div className="absolute w-full bg-white border border-gray-200 rounded-lg shadow-lg mt-2 p-2 z-30">
            {productTypeList.map(({ title, id }) => (
              <div
                key={id}
                className="p-2 cursor-pointer hover:bg-gray-100 flex justify-between"
                onClick={() => {
                  onChange(id);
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

export default ProductTypeSelect;
