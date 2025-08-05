'use client';

import Image from 'next/image';
import React from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useRef } from 'react';
const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);
  const swiperRef = useRef(null);
  return (
    <div className="w-full relative lg:max-w-[1920px] mx-auto z-0 min-h-[180px] lg:h-[400px] group ">
      <div className="absolute z-10 bottom-[42px] right-0 flex items-start  ">
        <Button
          className="bg-white border border-solid opacity-0 mr-10 ml-1 group-hover:opacity-100  rounded-full w-[40px] h-[40px] p-0 flex items-center justify-center border-neutral-300"
          onClick={() => swiperRef.current.slidePrev()}
        >
          <FiChevronRight className="w-5 h-5 text-gray-600" />{' '}
        </Button>
        <Button
          className="bg-white border border-solid border-neutral-300 mr-1 opacity-0  group-hover:opacity-100 rounded-full p-0 w-[40px] h-[40px] flex items-center justify-center"
          onClick={() => swiperRef.current.slideNext()}
        >
          <FiChevronLeft className="w-5 h-5 text-gray-600" />
        </Button>
      </div>

      <style jsx global>{`
        .swiper-pagination-bullet {
          width: 4px;
          height: 4px;
          border-radius: 9999px;
          margin-x: 1px;
          background-color: neutral-900;
          opacity: 0.5;
          transition: all 0.3s ease;
        }
        .swiper-pagination-bullet-active {
          width: 16px;
          height: 6px;
          opacity: 1;
        }
      `}</style>
      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
          zIndex: '0',
          maxWidth: '100%',
          height: 'auto',
          top: '0px'
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        centeredSlides={true}
        spaceBetween={7}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        breakpoints={{
          640: {
            slidesPerView: 1
          },
          0: {
            slidesPerView: 1.1
          }
        }}
        className="mySwiper w-full sm:rounded-2xl lg:rounded-none flex justify-center m-auto "
      >
        {newImagesBanner?.map((image, index) => (
          <SwiperSlide key={index} className="w-full sm:px-0">
            <div className="relative w-full min-h-[180px] lg:h-[400px] sm:aspect-[16/3] ">
              {' '}
              <Image
                src={image?.src}
                alt={`Slide ${index}`}
                fill
                className="object-cover rounded-2xl sm:rounded-none "
                sizes="100vw "
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PromotionalSlider;
