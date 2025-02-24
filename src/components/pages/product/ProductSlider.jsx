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

  useEffect(() => {
    if (swiperRef) {
      swiperRef.navigation.init();
      swiperRef.navigation.update();
    }
  }, [swiperRef]);

  return (
    <div className="relative my-8 px-8 pt-8 text-xs text-gray-700 border border-1 border-gray-300 rounded-lg shadow w-full">
      <div className="w-full">
        <div className='w-full flex flex-row mb-4 justify-between'>
          <div className="flex w-12/12 justify-between">
            <h2 className="text-black text-base font-bold md:text-lg pb-2 border-primary border-b-2">{title}</h2>
          </div>
        </div>
        <div className="custom-prev text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-20 cursor-pointer">
          <MdOutlineKeyboardArrowLeft size={32} />
        </div>
        <div className="custom-next text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 md:w-12 md:h-12  flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-20 cursor-pointer">
          <MdOutlineKeyboardArrowRight size={32} />
        </div>
        <Swiper
          onSwiper={setSwiperRef}
          centeredSlides={true}
          loop={true}
          navigation={{
            prevEl: '.custom-prev',
            nextEl: '.custom-next'
          }}
          modules={[Pagination, Navigation]}
          className="mySwiper h-36 my-2 divide-x divide-gray-500"
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 5
            },
            480: {
              slidesPerView: 1.5,
              spaceBetween: 10
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 15
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 25
            },
            1440: {
              slidesPerView: 5,
              spaceBetween: 30
            }
          }}
        >
          {productGroup?.map(({ MainPhotoLink, Name, ID, PriceMemu }) => (
            <SwiperSlide className="w-full h-full border-r border-gray-300 last:border-none z-10" key={ID}>
              <ProductSliderItem
                imageUrl={MainPhotoLink}
                title={Name}
                PriceMemu={PriceMemu}
                url={`/category/product/${ID}`}
                key={ID}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
};

export default ProductSlider;
