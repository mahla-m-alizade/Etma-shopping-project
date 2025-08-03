'use client';
import useFetch from '@/hooks/useFetch';
import { getCategories } from '@/api/apis';
import { usePersistentState } from '@/hooks/usePersistentState';
import CirculeImg from './CirculeImg';
import { Button } from '@material-tailwind/react';
import CategoryModal from './CategoryModal';
import { useState } from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay } from 'swiper/modules';
import SwiperCore, { Pagination } from 'swiper/core';
import { Swiper, SwiperSlide } from 'swiper/react';
const Circules = () => {
  const [open, setOpen] = useState(false);
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, {
    businessId
  });

  const mainCategories = categoryList?.filter((cat) => cat.step === 3) || [];
  const showMore = mainCategories.length > 8;
  const visibleCategories = showMore
    ? mainCategories.slice(0, 8)
    : mainCategories;

  return (
    !!visibleCategories.length && (
      <div className="relative px-3 lg:px-0  pt-4 py-2 w-full lg:container-2xl-w gap-5 flex justify-around items-start align-middle overflow-x-auto lg:no-scrollbar ">
        {visibleCategories.map((cat) => (
          <Button
            key={cat.id || cat.title}
            variant="text"
            ripple={false}
            className="bg-inherit flex justify-center flex-col items-center border-none w-[calc(25%-6px)] max-w-[90px] p-0"
            onClick={() => {
              window.open(`/category/${cat.id}`, '_blank');
            }}
          >
            {!!cat.iconLink && <CirculeImg src={cat.iconLink} />}
            <p className="w-full text-xs sm:text-md sm:font-semibold text-caption-strong text-neutral-700 mt-1 text-center ">
              {cat.title}
            </p>
          </Button>
        ))}

        {showMore && (
          <button
            // variant="text"
            // ripple={false}
            onClick={() => setOpen(true)}
            className="bg-inherit p-0 max-w-[90px] w-[calc(25%-6px)]border-none flex justify-center flex-col items-center border-none focus:outline-none focus:ring-0 focus:border-none"
          >
            <div className="w-[52px] h-[52px]  rounded-full bg-gray-200 flex items-center justify-center text-lg font-medium text-gray-600">
              ...
            </div>
            <p className="text-caption-strong text-neutral-700 mt-1 text-center px-3 lg:px-4">
              بیشتر
            </p>
          </button>
        )}
        <CategoryModal open={open} setOpen={setOpen} data={mainCategories} />
      </div>
    )
  );
};

export default Circules;
