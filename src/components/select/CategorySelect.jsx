import { getCategories } from '@/api/endpoint';
import { categorySlice } from '@/utils/utils';
import { Input } from '@material-tailwind/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaMinus, FaPlus } from 'react-icons/fa';
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io';

const CategorySelect = ({ title, id, error, handleChangeValue, required }) => {
  const [categoryList, setCategoryList] = useState([]);
  const [isOpen, setOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState([null, null, null]);
  const [disabled, setDisabled] = useState('');
  const router = useRouter();
  const businessId = router.query?.businessId;

  useEffect(() => {
    setCategoryList([]);
    getCategories({ businessId }).then((result) => {
      setCategoryList(result || []);
      if (!result) {
        setDisabled('امکان تعریف محصول برای این کسب و کار وجود ندارد');
      } else {
        setDisabled('');
      }
    });
    setOpen(false);
    setSelectedValues([null, null, null]);
  }, [businessId]);

  const handleCategoryClick = (selectedId, level) => {
    setSelectedValues((prev) => {
      const updatedValues = [...prev];
      updatedValues[level] = updatedValues[level] ? null : selectedId;
      return updatedValues;
    });
  };

  return (
    <div className="text-right">
      <div className="relative w-full  gap-4">
        <div className="flex flex-row justify-between">
          <label
            htmlFor="business"
            className="text-sm font-semibold text-gray-900 flex flex-row gap-1"
          >
            <span>{title}</span>
            <span className="text-red-500">{required && '*'}</span>
          </label>
          <p className="text-red-500 text-xs">{error || disabled}</p>
        </div>
        <div className="mt-2">
          <Input
            className="rounded border appearance-none border-gray-200 focus:outline-none focus:border-red-500 text-gray-600 w-full read-only px-9"
            value={
              categoryList.filter((category) => category.id === id)[0]?.title ||
              ''
            }
            icon={
              isOpen ? (
                <IoIosArrowUp className="mx-4" />
              ) : (
                <IoIosArrowDown className="mx-4" />
              )
            }
            onClick={() => setOpen((prev) => !prev)}
            readOnly
          />
        </div>
        {isOpen && (
          <div className="relative w-full border border-gray-200 rounded-lg p-2 mt-2">
            {/* Level 1 */}
            {categorySlice(categoryList, 1, 0)
              .filter((item) =>
                selectedValues[0] ? item.id === selectedValues[0] : true
              )
              .map(({ title, id }) => (
                <div
                  key={id}
                  className="flex items-center gap-4 cursor-pointer py-1 font-normal text-xs mx-4"
                  onClick={() => handleCategoryClick(id, 0)}
                >
                  {selectedValues[0] === id ? (
                    <FaMinus className="mt-1" />
                  ) : (
                    <FaPlus className="mt-1" />
                  )}
                  {title}
                </div>
              ))}

            {/* Level 2 */}
            {categorySlice(categoryList, 2, selectedValues[0])
              .filter((item) =>
                selectedValues[1] ? item.id === selectedValues[1] : true
              )
              .map(({ title, id }) => (
                <div
                  key={id}
                  className="flex items-center gap-4 pl-4 cursor-pointer py-1 font-normal text-xs mx-10"
                  onClick={() => handleCategoryClick(id, 1)}
                >
                  {selectedValues[1] === id ? (
                    <FaMinus className="mt-1" />
                  ) : (
                    <FaPlus className="mt-1" />
                  )}
                  {title}
                </div>
              ))}

            {/* Level 3 */}
            {categorySlice(categoryList, 3, selectedValues[1])
              .filter((item) =>
                selectedValues[2] ? item.id === selectedValues[2] : true
              )
              .map(({ title, id }) => (
                <div
                  key={id}
                  className="pl-8 cursor-pointer py-1 font-normal text-xs mx-16"
                  onClick={() => {
                    setOpen((prev) => !prev);
                    handleChangeValue(id);
                  }}
                >
                  {title}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategorySelect;
