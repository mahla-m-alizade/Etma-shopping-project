'use client';

import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { useEffect, useState } from 'react';
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const ProductSlider = ({ title, productGroup }) => {
  const [swiperRef, setSwiperRef] = useState(null);
  const uniqueId = `slider-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    if (swiperRef) {
      swiperRef.navigation.init();
      swiperRef.navigation.update();
    }
  }, [swiperRef]);

  return (
    <div className="relative my-8 px-8 pt-8 text-xs text-gray-700 border border-1 border-gray-300 rounded-lg shadow w-full">
<<<<<<< HEAD
=======
      <h1>ProductSlider</h1>
>>>>>>> cc2f1a1 (first commit-first branch)
      <div className="w-full">
        <div className="w-full flex flex-row mb-4 justify-between">
          <div className="flex w-12/12 justify-between">
            <h2 className="text-black text-base font-bold md:text-lg pb-2 border-primary border-b-2">
              {title}
            </h2>
          </div>
        </div>
<<<<<<< HEAD
=======

>>>>>>> cc2f1a1 (first commit-first branch)
        <div
          id={`${uniqueId}-prev`}
          className="text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 md:w-10 md:h-10 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer"
        >
          <MdOutlineKeyboardArrowLeft size={28} />
        </div>
        <div
          id={`${uniqueId}-next`}
          className="text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 md:w-10 md:h-10 flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer"
        >
          <MdOutlineKeyboardArrowRight size={28} />
        </div>

        <Swiper
          onSwiper={setSwiperRef}
          centeredSlides={true}
          loop={true}
          navigation={{
            prevEl: `#${uniqueId}-prev`,
            nextEl: `#${uniqueId}-next`
          }}
          modules={[Pagination, Navigation]}
<<<<<<< HEAD
          className="mySwiper h-36 my-2 divide-x divide-gray-500"
=======
          className="mySwiper h-auto py-2 my-2 divide-x divide-gray-500"
>>>>>>> cc2f1a1 (first commit-first branch)
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 5 },
            480: { slidesPerView: 1.5, spaceBetween: 5 },
            640: { slidesPerView: 2.5, spaceBetween: 3 },
            768: { slidesPerView: 3.5, spaceBetween: 3 },
            1024: { slidesPerView: 4.5, spaceBetween: 5 },
            1440: { slidesPerView: 5.5, spaceBetween: 5 }
          }}
        >
          {productGroup?.map(({ MainPhotoLink, Name, ID: id, PriceMemu }) => (
            <SwiperSlide
              className="w-full h-full border-r border-gray-300 last:border-none z-10"
              key={id}
            >
              <ProductSliderItem
                imageUrl={MainPhotoLink}
                title={Name}
                PriceMemu={PriceMemu}
                url={`/category/product/${id}`}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductSlider;
