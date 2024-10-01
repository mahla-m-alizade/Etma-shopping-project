import { getCategories } from '@/api/endpoint';
import Modal from '@/components/common/Modal';
import CategoryItem from '@/layout/common/category/CategoryListItem';
import { categorySlice } from '@/utils/utils';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import MegaMnuSection from './MegaMnuSection';
import { HiOutlineChevronDown } from 'react-icons/hi';
import {
  Typography,
  ListItem,
  Menu,
  MenuHandler,
  MenuList
} from '@material-tailwind/react';

const MegaManu = () => {
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState();
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    (async () => {
      const result = await getCategories();
      setCategoryList(result);
    })();
  }, []);

  return (
    <div
      id="mega-menu"
      className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1"
    >
      <Menu
        open={isMenuOpen}
        handler={setIsMenuOpen}
        offset={{ mainAxis: 20 }}
        placement="bottom"
      >
        <MenuHandler>
          <div className='w-full flex cursor-pointer text-sm lg:text-md items-center py-1 px-2'>
            دسته بندی
            <HiOutlineChevronDown
              strokeWidth={2.5}
              className={`hidden transition-transform lg:block cursor-pointer ${
                isMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </div>
        </MenuHandler>
        <MenuList className="hidden w-10/12 rounded-xl lg:block" placeholder={undefined} onPointerEnterCapture={undefined} onPointerLeaveCapture={undefined}>
          <div className="flex flex-row w-full min-h-96">
            <div className="w-1/5 bg-cyan-800 p-5">
              <ul
                className="space-y-4 pt-500"
                aria-labelledby="mega-menu-dropdown-button"
              >
                {categorySlice(categoryList, 1, 0).map(({ title, id }:any, key:any) => (
                  <CategoryItem
                    key={key}
                    title={title}
                    id={id}
                    isIconAfter={true}
                    onClick={() => {
                      setSelectedCategoryId(id);
                    }}
                  />
                ))}
              </ul>
            </div>
            <div
              id=""
              className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white"
            >
              {categorySlice(categoryList, 2, selectedCategoryId).map(
                ({ title, id }:any) => (
                  <MegaMnuSection
                    id={id}
                    title={title}
                    key={id}
                    categoryList={categoryList}
                  />
                )
              )}
            </div>
          </div>
        </MenuList>
      </Menu>
      {/* <Link
        href="#"
        id="mega-menu-dropdown-button"
        data-dropdown-toggle="mega-menu-dropdown"
        className={`flex items-center justify-between w-full font-normal  text-gray-400  hover:text-white text-sm border-b lg:w-[100px] md:hover:bg-transparent md:border-0 py-1 px-2 ${
          isMegaMenuOpen && 'text-white'
        }`}
        onClick={() => setIsMegaMenuOpen((prev) => !prev)}
      >
        دسته بندی
        <svg
          className="w-2.5 h-2.5"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 10 6"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="m1 1 4 4 4-4"
          />
        </svg>
      </Link>
      {isMegaMenuOpen && (
        <Modal handleOpen={() => setIsMegaMenuOpen(false)}>
          <div
            id="mega-menu-dropdown"
            className={`absolute z-50 top-[6.5rem] w-8/12 text-sm shadow-lg dark:border-gray-700 dark:bg-gray-700 ${
              isMegaMenuOpen ? 'translate-y-0' : 'translate-y-full'
            }`}
          >
            <div className="flex flex-row w-full min-h-96">
              <div className="w-1/5 bg-cyan-800 p-5">
                <ul
                  className="space-y-4 pt-500"
                  aria-labelledby="mega-menu-dropdown-button"
                >
                  {categorySlice(categoryList, 1, 0).map(
                    ({ title, id }, key) => (
                      <CategoryItem
                        key={key}
                        title={title}
                        id={id}
                        isIconAfter={true}
                        onClick={() => {
                          setSelectedCategoryId(id);
                        }}
                      />
                    )
                  )}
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
                  )
                )}
              </div>
            </div>
          </div>
        </Modal>
      )} */}
    </div>
  );
};

export default MegaManu;
