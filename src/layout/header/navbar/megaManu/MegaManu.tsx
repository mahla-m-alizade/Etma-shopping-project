import { getCategoryList } from '@/api/endpoint';
import { categorySlice } from '@/utils/utils';
import { ChevronLeftIcon } from '@heroicons/react/outline';
import { useEffect, useState } from 'react';
import MegaMnuSection from './MegaMnuSection';

const MegaManu = () => {
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  useEffect(() => {
    (async () => {
      const result = await getCategoryList();
      console.log(categorySlice(categoryList, 1, 0));
      setCategoryList(result);
    })();
  }, []);

  // const handleOutsideClick = (event) => {
  //   if (!event.target.closest('.mega-menu-dropdown')) {
  //     setIsMegaMenuOpen(false);
  //   }
  // };

  // useEffect(() => {
  //   document.addEventListener('click', handleOutsideClick);
  //   return () => {
  //     document.removeEventListener('click', handleOutsideClick);
  //   };
  // }, []);

  return (
    <div
      id="mega-menu"
      className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
    >
      <ul className="flex flex-col mt-4 font-medium md:flex-row md:mt-0 md:space-x-8 rtl:space-x-reverse">
        <li>
          <button
            id="mega-menu-dropdown-button"
            data-dropdown-toggle="mega-menu-dropdown"
            className="flex items-center justify-between w-full py-2 px-3 font-normal text-white text-sm border-b border-gray-100 md:w-auto hover:bg-gray-50 md:hover:bg-transparent md:border-0 md:hover:text-blue-600 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-blue-500 md:dark:hover:bg-transparent dark:border-gray-700"
            onClick={() => setIsMegaMenuOpen((prev) => !prev)}
          >
            لیست محصولات
            <svg
              className="w-2.5 h-2.5 ms-3"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 6"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="m1 1 4 4 4-4"
              />
            </svg>
          </button>
          {isMegaMenuOpen && (
            <div
              id="mega-menu-dropdown"
              className={`absolute z-10 top-28 w-10/12 text-sm border border-gray-100 shadow-lg dark:border-gray-700 dark:bg-gray-700 ${
                isMegaMenuOpen ? 'translate-y-0' : 'translate-y-full'
              }`}
            >
              <div className="flex flex-row w-full min-h-96">
                <div className="w-1/6 bg-cyan-800 p-5">
                  <div className="text-center mb-5">
                    <a
                      href="#"
                      className="inline-block text-sm px-4 py-2 leading-none border rounded text-white border-white hover:border-transparent hover:text-teal-500 hover:bg-white mt-4 lg:mt-0"
                    >
                      نمایش همه
                    </a>
                  </div>
                  <ul
                    className="space-y-4 pt-500"
                    aria-labelledby="mega-menu-dropdown-button"
                  >
                    {categorySlice(categoryList, 1, 0).map(({ title, id }) => (
                      <li
                        className="flex flex-row justify-between items-center align-center"
                        onClick={() => setSelectedCategoryId(id)}
                        key={id}
                      >
                        <a
                          href="#"
                          className="text-gray-300 text-base dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500"
                        >
                          {title}
                        </a>
                        <div className="w-3 h-min">
                          <ChevronLeftIcon />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  id=""
                  className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white"
                >
                  {categorySlice(categoryList, 2, selectedCategoryId).map(
                    ({ title, id }) => (
                      <MegaMnuSection
                        id={id}
                        title={title}
                        key={id}
                        categoryList={categoryList}
                      />
                    ),
                  )}
                </div>
              </div>
            </div>
          )}
        </li>
      </ul>
    </div>
  );
};

export default MegaManu;
