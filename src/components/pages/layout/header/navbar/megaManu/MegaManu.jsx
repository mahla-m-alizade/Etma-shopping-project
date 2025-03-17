'use client';
import { getCategories } from '@/api/apis';
import CategoryItem from '@/components/pages/category/CategoryListItem';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { categorySlice } from '@/utils/utils';
import { Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi';
//---------------------------------------------------------------------------------------

const MegaManu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [parentIds, setParentIds] = useState([]);
  const [activeId, setActiveId] = useState(0);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, { businessId });

  return (
    <div
      id="mega-menu"
      className="items-center  hidden w-full sm:flex gap-2 sm:w-auto sm:order-1 h-10"
    >
      <Menu
        dismiss={{
          itemPress: false
        }}
        animate={{
          mount: { y: 0 },
          unmount: { y: 25 }
        }}
        placement="bottom-end"
        lockScroll={true}
      >
        <MenuHandler>
          <div className="w-full flex cursor-pointer text-xs lg:text-md items-center py-1 px-2 gap-1 h-10">
            دسته بندی
            <HiOutlineChevronDown
              strokeWidth={2.5}
              className={` transition-transform cursor-pointer ${isMenuOpen ? 'rotate-180' : ''}`}
            />
          </div>
        </MenuHandler>
        <MenuList className="!top-[85px] w-8/12 max-xl:w-9/12 max-lg:w-full max-sm:hidden p-0 focus:border-none shadow-2xl rounded-md !z-[9999]">
          <div
            className="flex flex-row w-full min-h-96 hover:border-none active:border-none !z-50"
            tabIndex={1}
          >
            <div className="w-1/5 max-lg:w-2/6 bg-primary p-5 rounded-r-md z-50">
              <ul
                className="gap-y-10 pt-500"
                aria-labelledby="mega-menu-dropdown-button"
              >
                {categorySlice(categoryList, 1, 0)?.map(
                  ({ title, id, parentId }, key) => (
                    <CategoryItem
                      key={key}
                      title={title}
                      id={id}
                      isIconAfter={true}
                      onClick={() => {
                        setParentIds((prevIds) => [...prevIds, +parentId]);
                        setActiveId(id);
                        setClickedTitle(title);
                      }}
                    />
                  )
                )}
              </ul>
            </div>
            <div
              id=""
              className="flex-1 grid grid-cols-4 md:grid-cols-6 bg-white rounded-l-md hover:border-none active:border-none z-50"
            >
            </div>
          </div>
        </MenuList>
      </Menu>
    </div>
  );
};

export default MegaManu;
