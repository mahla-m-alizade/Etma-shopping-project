import { ChevronLeftIcon, HomeIcon } from '@heroicons/react/outline';
import Link from 'next/link';

const Breadcrumb = () => {
  const routes = [
    { title: 'Home', icon: <HomeIcon /> },
    { title: 'Templates', icon: <ChevronLeftIcon /> },
    { title: 'Fleabite', icon: <ChevronLeftIcon /> },
  ];
  return (
    <nav
      className="flex px-5 py-3 text-gray-700 border border-gray-200 rounded-lg bg-gray-50 dark:bg-gray-800 dark:border-gray-700"
      aria-label="Breadcrumb"
    >
      <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
        {routes.map(({ title, icon }) => (
          <li aria-current="page" key={title}>
            <Link href="/category/product">
              <div className="flex items-center">
                {icon}
                <span className="ms-1 text-sm font-medium text-gray-500 md:ms-2 dark:text-gray-400">
                  {title}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
