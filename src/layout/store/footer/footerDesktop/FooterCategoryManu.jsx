'use client';
import { getCategories } from '@/api/endpoint';
import { HiOutlineChevronLeft } from 'react-icons/hi';

import Link from 'next/link';
import { useSharedValues } from '@/hooks/useSharedValues';
import useFetch from '@/hooks/useFetch';

const FooterCategoryManu = () => {
  const { businessId } = useSharedValues();
  const { data: categoryList } = useFetch(getCategories, { businessId });

  return (
    <div className="w-5/12">
      <p className="text-right mb-3">دسته بندی اصلی فروشگاه</p>
      <ul className="text-center flex flex-col gap-1">
        {categoryList?.map(({ title, id }) => (
          <Link href={`/category/${id}`} key={id}>
            <li className="text-right flex align-middle items-start">
              <div className="w-3 mt-2 ml-2">
                <HiOutlineChevronLeft size={12} />
              </div>
              <p className="text-sm text-gray-400  hover:text-white">{title}</p>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default FooterCategoryManu;
