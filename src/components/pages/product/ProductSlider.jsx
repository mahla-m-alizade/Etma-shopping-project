

'use client';
import BoxLoader from '@/components/base/loaders/BoxLoader';
import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { useState, useEffect } from 'react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import Link from 'node_modules/next/link';




const ProductSlider = ({ title, productGroup, loading }) => {
  const [swiperRef, setSwiperRef] = useState(null);

  useEffect(() => {
    if (swiperRef) {
      swiperRef.navigation.init();
      swiperRef.navigation.update();
    }
  }, [swiperRef]);

  return (
    loading ? <BoxLoader width='item' variant='list' /> :
      <div className="relative my-8 px-8 py-8 ext-xs text-gray-700 bg-gray-100 border border-1 border-gray-300 rounded-lg shadow">
        <div className="w-full">
          <div className="flex w-full justify-between mb-4">
            <h2 className="text-black text-base md:text-lg ">{title}</h2>
          </div>
          <div className="custom-prev bg-white border rounded-full w-8 h-8 md:w-12 md:h-12 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-black z-10">
            <MdOutlineKeyboardArrowLeft size={20} />
          </div>

          <div className="custom-next bg-white border rounded-full w-8 h-8 md:w-12 md:h-12  flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-black z-10">
            <MdOutlineKeyboardArrowRight size={20} />
          </div>


          <Swiper
            onSwiper={setSwiperRef}
            centeredSlides={true}
            // loop={true}
            navigation={{
              prevEl: '.custom-prev',
              nextEl: '.custom-next',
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
  );
};

export default ProductSlider;
