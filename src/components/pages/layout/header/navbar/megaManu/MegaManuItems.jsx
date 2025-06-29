import { devCategoryCreator } from '@/api/utils/config';
import Link from 'next/link';

const MegaManuItems = ({ title = '0000000000', id }) => {
  return (
    <ul className="space-y-2" aria-labelledby="mega-menu-dropdown-button">
      <li>
        <Link
          href={`/category/${devCategoryCreator(id)}`}
          className="text-gray-800  hover:text-blue-600 dark:hover:text-blue-500 "
        >
          {title}
        </Link>
      </li>
    </ul>
  );
};

export default MegaManuItems;
