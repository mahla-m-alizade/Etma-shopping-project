'use client';
import { getCategoryList } from '@/api/endpoint';
import { categorySlice } from '@/utils/utils';
import { ChevronLeftIcon } from '@heroicons/react/outline';
import { useEffect, useState } from 'react';

const FooterCategoryManu = () => {
  const [categoryList, setCategoryList] = useState([]);
  useEffect(() => {
    (async () => {
      const result = await getCategoryList();
      setCategoryList(categorySlice(result, 1, 0));
    })();
  }, []);

  return (
    <div className="w-5/12">
      <p className="text-right mb-3">دسته بندی اصلی فروشگاه</p>
      <ul className="text-white text-center flex flex-col gap-1">
        {categoryList.map(({ title, key }) => (
          <li key={key} className="text-right flex align-middle items-start">
            <div className="w-3 mt-2 ml-2">
              <ChevronLeftIcon />
            </div>
            <p className='text-sm'>
            {title}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterCategoryManu;
