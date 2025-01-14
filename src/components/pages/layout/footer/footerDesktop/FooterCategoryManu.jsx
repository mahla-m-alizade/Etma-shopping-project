'use client';
import { getCategories } from '@/api/endpoint';
import { LuCircle } from 'react-icons/lu';

import useFetchOnce from '@/hooks/useFetch';
import Link from 'next/link';
import { usePersistentState } from '@/hooks/usePersistentState';

const FooterCategoryManu = () => {
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetchOnce(getCategories, { businessId });

  return (
    <div className="w-5/12">
      <p className="text-right mb-3">دسته بندی اصلی فروشگاه</p>
      <ul className="text-center flex flex-col gap-1">
        {categoryList?.slice(0, 6).map(({ title, id }) => (
          <Link href={`/category/${id}`} key={id}>
            <li className="text-right flex align-middle items-start">
              <div className="w-3 mt-2 ml-2  text-white">
                <LuCircle size={12} />
              </div>
              <p className="text-sm text-white hover:text-white mb-1">
                {title}
              </p>
            </li>
          </Link>
        ))}
      </ul>
    </div>
  );
};

export default FooterCategoryManu;
