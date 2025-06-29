import { HiOutlineChevronLeft } from 'react-icons/hi';

import Link from 'next/link';
import { devCategoryCreator } from '@/api/utils/config';

const CategoryItem = ({ title, id, isIconAfter = false, onClick }) => {
  return (
    <Link href={`/category/${devCategoryCreator(id)}`} key={id}>
      <li
        className={`text-right flex align-middle items-start text-gray-200 hover:text-white pointer-events-none ${
          isIconAfter && 'justify-between'
        }`}
        onClick={onClick}
      >
        {!isIconAfter && (
          <div className="w-3 mt-2 ml-2">
            <HiOutlineChevronLeft />
          </div>
        )}
        <p className="text-sm hover:text-white">{title}</p>
        {isIconAfter && (
          <div className="w-3 mt-2 ml-2">
            <HiOutlineChevronLeft />
          </div>
        )}
      </li>
    </Link>
  );
};

export default CategoryItem;
