import { categorySlice } from '@/utils/utils';
import Link from 'next/link';
import MegaManuItems from './MegaManuItems';
import { devCategoryCreator } from '@/api/utils/config';

const MegaMnuSection = ({ title, id, categoryList }) => {
  return (
    <div className="p-4 pb-0 text-gray-900 md:pb-4 dark:text-white translate-x-0.5">
      <Link href={`/category/${devCategoryCreator(id)}`} className="cursor-pointer">
        <div className="border-r-4 border-primary pr-2">
          <p className="text-base mb-2 text-black">{title}</p>
        </div>
      </Link>
      {categorySlice(categoryList, 3, id).map(({ title, id }) => (
        <MegaManuItems
          title={title}
          id={id}
          categoryList={categoryList}
          key={id}
        />
      ))}
    </div>
  );
};

export default MegaMnuSection;
