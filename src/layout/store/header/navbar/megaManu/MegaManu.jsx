import { getCategories } from '@/api/endpoint';
import CategoryItem from '@/layout/common/category/CategoryListItem';
import { categorySlice } from '@/utils/utils';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';
import MegaMnuSection from './MegaMnuSection';

const MegaManu = () => {
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const result = await getCategories({ businessId });
      setCategoryList(result);
    })();
  }, []);

  return (
    <div
      id="mega-menu"
      className="items-center justify-between hidden w-full sm:flex sm:w-auto sm:order-1"
    >
      <Menu
        open={isMenuOpen}
        handler={setIsMenuOpen}
        offset={{ mainAxis: 20 }}
        placement="bottom-end"
      >
        <MenuHandler>
          <div className="w-full flex cursor-pointer text-sm lg:text-md items-center py-1 px-2 gap-1">
            دسته بندی
            <HiOutlineChevronDown
              strokeWidth={2.5}
              className={` transition-transform cursor-pointer ${
                isMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </div>
        </MenuHandler>
        <MenuList
          className="!top-[97px] w-8/12 max-xl:w-9/12 max-lg:w-full max-sm:hidden p-0 focus:border-none shadow-xl rounded-md"
          placeholder={undefined}
          onPointerEnterCapture={undefined}
          onPointerLeaveCapture={undefined}
        >
          <div className="flex flex-row w-full min-h-96" tabIndex={1}>
            <div className="w-1/5 max-lg:w-2/6 bg-cyan-800 p-5 rounded-r-md">
              <ul
                className="gap-y-10 pt-500"
                aria-labelledby="mega-menu-dropdown-button"
              >
                {categorySlice(categoryList, 1, 0)?.map(
                  ({ title, id }, key) => (
                    <CategoryItem
                      key={key}
                      title={title}
                      id={id}
                      isIconAfter={true}
                      onMouseEnter={() => {
                        setSelectedCategoryId(id);
                      }}
                    />
                  )
                )}
              </ul>
            </div>
            <div
              id=""
              className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white rounded-l-md"
            >
              {categorySlice(categoryList, 2, selectedCategoryId)?.map(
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
        </MenuList>
      </Menu>
    </div>
  );
};

export default MegaManu;
