'use client';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { useEffect, useState } from 'react';
import { IoIosArrowBack } from "react-icons/io";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const ProductSlider = ({ title, productGroup, loading }) => {
  const [swiperRef, setSwiperRef] = useState(null);

  useEffect(() => {
    if (swiperRef) {
      swiperRef.navigation.init();
      swiperRef.navigation.update();
    }
  }, [swiperRef]);

  return (
    loading ? (
      <BoxLoader size="slider" />
    ) : (
      <div className="relative my-8 px-8 pt-8 ext-xs text-gray-700 border border-1 border-gray-300 rounded-lg shadow w-11/12">
        <div className="w-full">
          <div className='flex flex-row mb-4 justify-between'>
            <div className="flex w-1/12 justify-between">
              <h2 className="text-black text-base font-bold md:text-lg pb-2 border-primary border-b-2">{title}</h2>
            </div>
            <div className='flex align-middle'>
              <h2 className="text-base font-bold md:text-sm pb-2">نمایش همه</h2>
              <IoIosArrowBack size={20} className="text-primary" />
            </div>
          </div>
          <div className="custom-prev text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer">
            <MdOutlineKeyboardArrowLeft size={32} />
          </div>
          <div className="custom-next text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 md:w-12 md:h-12  flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2z-10 cursor-pointer">
            <MdOutlineKeyboardArrowRight size={32} />
          </div>
          <Swiper
            onSwiper={setSwiperRef}
            centeredSlides={true}
            // loop={true}
            navigation={{
              prevEl: '.custom-prev',
              nextEl: '.custom-next'
            }}
            modules={[Pagination, Navigation]}
            className="mySwiper h-40 my-0"
            breakpoints={{
              320: {
                slidesPerView: 2.5,
                spaceBetween: 2
              },
              640: {
                slidesPerView: 3.5,
                spaceBetween: 5
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 10
              },
              1024: {
                slidesPerView: 5.5,
                spaceBetween: 10
              }
            }}
          >
            {productGroup?.map(({ MainPhotoLink, Name, ID, PriceMemu }) => (
              <SwiperSlide className="w-full h-full " key={ID}>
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
  );
};

export default ProductSlider;
