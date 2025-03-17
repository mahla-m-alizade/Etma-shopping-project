'use client';
import { getCategories } from '@/api/apis';
import { Drawer } from '@material-tailwind/react';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { categorySlice } from '@/utils/utils';
import Link from 'next/link';
import { useState } from 'react';
import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';

const CategoryDrawer = ({ open, handleClose }) => {
  const [parentIds, setParentIds] = useState([]);
  const [clickedTitle, setClickedTitle] = useState('');
  const [activeId, setActiveId] = useState(0);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, { businessId });
  const filteredCategoryList = categorySlice(
    categoryList,
    parentIds.length + 1,
    activeId
  );

  console.log('ّfooter==categoryList===>', categoryList);
  // console.log(
  //   'ّfooter==== categorySlice ===>',
  //   categorySlice(categoryList, 1, 0)
  // );
  console.log(' parentIds =========>', parentIds);
  console.log(' parentIds.length + 1 =========>', parentIds.length + 1);
  console.log(' activeId  =========>', activeId);

  return (
    <Drawer
      placement="bottom"
      open={open}
      onClose={handleClose}
      className={` bg-white  mb-0 mt-6  ${open ? '!max-h-[50vh] !h-[50vh] fixed z-50  rounded-t-xl' : 'hidden'} sm:hidden overflow-y-scroll `}
      overlayProps={{
        className: 'fixed z-50'
      }}
    >
      <ul className="text-center flex flex-col gap-1 z-10">
        {parentIds.length > 0 && (
          <Link
            className="w-full flex flex-row gap-2 cursor-pointer hover:text-primary"
            onClick={() => {
              setParentIds((prevIds) => [...prevIds.slice(0, -1)]);
              setActiveId(parentIds[parentIds.length - 1] || 0);
            }}
            href={`/category/${activeId}`}
          >
            <div className="h-4 w-4 mt-1 text-gray-500">
              <HiOutlineChevronRight />
            </div>
            <Link href={``} className="text-thin text-gray-500">
              {clickedTitle}
            </Link>
          </Link>
        )}
        {filteredCategoryList?.map(({ title, id, parentId }) => (
          <li
            className="cursor-pointer"
            key={id}
            onClick={() => {
              if (parentIds.length > 1) {
              } else {
                setParentIds((prevIds) => [...prevIds, +parentId]);
                setActiveId(id);
                setClickedTitle(title);
              }
            }}
          >
            <Link
              href={`/category/${id}`}
              className="text-right flex align-middle items-start text-black hover:text-primary cursor-pointer justify-between"
            >
              <p className="text-sm hover:text-primary">{title}</p>
              <div className="w-3 mt-2 ml-2">
                <HiOutlineChevronLeft />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Drawer>
  );
};

export default CategoryDrawer;
