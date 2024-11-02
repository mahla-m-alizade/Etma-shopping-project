import { getCategories } from '@/api/endpoint';
import { categorySlice } from '@/utils/utils';
import { Checkbox, Option, Select } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { RiArrowDownSFill, RiArrowUpSFill } from 'react-icons/ri';

const CategorySelect = ({ title, values = [], onClick }) => {
  const [categoryList, setCategoryList] = useState([]);
  useEffect(() => {
    (async () => {
      const result = await getCategories();
      setCategoryList(result || []);
    })();
  }, []);

  console.log(values);
  return (
    <div className="text-right gap-4">
      <label
        htmlFor="select"
        className="text-sm font-semibold text-gray-900 w-full"
      >
        {title}
      </label>
      <div className={`relative w-full`}>
        <Select
          className={`rounded border appearance-none border-gray-200 focus:outline-none focus:border-red-500 font-medium text-sm text-gray-600 w-full`}
          value="1"
        >
          {values?.length >= 0 &&
            categoryList?.length &&
            categorySlice(categoryList, 1, 0).map(({ title, id }: any) => (
              <Option
                value={id}
                className="flex flex-row align-middle py-0 px-0"
                index={id}
              >
                {values[0] === id ? (
                  <RiArrowUpSFill className="flex justify-center items-center mt-3" />
                ) : (
                  <RiArrowDownSFill className="flex justify-center items-center mt-3" />
                )}
                <Checkbox
                  color="blue"
                  defaultChecked
                  label={title}
                  checked={values[0] === id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick(id, 0);
                  }}
                />
              </Option>
            ))}
          {!values[1] &&
            categoryList?.length &&
            categorySlice(categoryList, 2, values[0]).map(
              ({ title, id }: any) => (
                <Option
                  value={id}
                  className="flex flex-row align-middle py-0 px-6"
                  index={id}
                >
                  {values[0] === id ? (
                    <RiArrowUpSFill className="flex justify-center items-center mt-3" />
                  ) : (
                    <RiArrowDownSFill className="flex justify-center items-center mt-3" />
                  )}
                  <Checkbox
                    color="blue"
                    defaultChecked
                    label={title}
                    checked={values[0] === id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onClick(id, 0);
                    }}
                  />
                </Option>
              )
            )}
          {/* {categorySlice(categoryList, 1, 0).map(({ title, id }: any) => (
            <Option
              value={id}
              className="flex flex-row align-middle py-0 px-7"
              index={id}
              onClick={() => onClick(id)}
            >
              <RiArrowDownSFill className="flex justify-center items-center mt-3" />
              <Checkbox color="blue" defaultChecked label={title} />
            </Option>
          ))} */}
          {/* {values?.length === 3 &&
            categoryList?.length &&
            categorySlice(categoryList, 1, 0).map(({ title, id }: any) => (
              <Option
                value={id}
                key={id}
                className="flex flex-row align-middle py-0 px-14"
                index={id}
              >
                <RiArrowDownSFill className="flex justify-center items-center mt-3" />
                <Checkbox color="blue" defaultChecked label={title} />
              </Option>
            ))} */}
        </Select>
      </div>
    </div>
  );
};

export default CategorySelect;
