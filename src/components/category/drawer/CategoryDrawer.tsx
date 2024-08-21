import { getCategoryList } from '@/api/endpoint';
import { categorySlice } from '@/utils/utils';
import { ArrowRightIcon, ChevronLeftIcon } from '@heroicons/react/outline';
import { useEffect, useState } from 'react';
import Drawer from '../../common/Drawer';

const CategoryDrawer = ({ handleModalOpen, isOpen }) => {
  const [categoryList, setCategoryList] = useState([]);
  const [parentIds, setParentIds] = useState<number[]>([]);
  const [filteredCategoryList, setFilteredCategoryList] = useState([]);
  const [clickedTitle, setClickedTitle] = useState([]);
  const [activeId, setActiveId] = useState(0);
  useEffect(() => {
    (async () => {
      const result = await getCategoryList();
      setCategoryList(result);
    })();
  }, []);

  useEffect(() => {
    (async () => {
      setFilteredCategoryList(
        categorySlice(categoryList, parentIds.length + 1, activeId),
      );
    })();
  }, [parentIds, activeId, categoryList]);

  return (
    <Drawer title="دسته بندی" handleModalOpen={handleModalOpen} isOpen={isOpen}>
      <ul className="text-center flex flex-col gap-1">
        {parentIds.length > 0 && (
          <div
            className="w-full flex flex-row gap-2"
            onClick={() => {
              setParentIds((prevIds) => [...prevIds.slice(0, -1)]);
              setActiveId(parentIds[parentIds.length - 1]);
            }}
          >
            <div className="h-4 w-4 mt-1">
              <ArrowRightIcon />
            </div>
            <p className="text-thin">{clickedTitle}</p>
          </div>
        )}
        {filteredCategoryList.map(({ title, id, parentId }) => (
          <li
            className="text-right flex align-middle items-start text-gray-400 hover:text-white justify-between"
            key={id}
            onClick={() => {
              if (parentIds.length > 1) {
                handleModalOpen();
              } else {
                setParentIds((prevIds) => [...prevIds, +parentId]);
                setActiveId(id);
                setClickedTitle(title);
              }
            }}
          >
            <p className="text-sm hover:text-white">{title}</p>
            <div className="w-3 mt-2 ml-2">
              <ChevronLeftIcon />
            </div>
          </li>
        ))}
      </ul>
    </Drawer>
  );
};

export default CategoryDrawer;
