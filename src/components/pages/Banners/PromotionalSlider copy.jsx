'use client';
import 'globals.css';
import Image from 'next/image';
import React from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay } from 'swiper/modules';
import SwiperCore, { Pagination } from 'swiper/core';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useRef } from 'react';
import { fromJSON } from 'node_modules/postcss/lib/postcss';
const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);
  const swiperRef = useRef(null);
  SwiperCore.use([Pagination]);
  return (
    <div className="w-full relative  z-0 min-h-[180px] group ">
      <div className="absolute z-10 bottom-5 flex items-center gap-3 sm:gap-6 mx-6 sm:mx-8">
        {' '}
        <Button
          className="bg-white border opacity-0  group-hover:opacity-100 border-gray-300 rounded-full w-[40px] h-[40px] p-0 flex items-center justify-center"
          onClick={() => swiperRef.current.slidePrev()}
        >
          <FiChevronRight className="w-5 h-5 text-gray-600" />{' '}
        </Button>
        <Button
          className="bg-white  border border-gray-300 opacity-0  group-hover:opacity-100 rounded-full p-0 w-[40px] h-[40px] flex items-center justify-center"
          onClick={() => swiperRef.current.slideNext()}
        >
          <FiChevronLeft className="w-5 h-5 text-gray-600" />
        </Button>
      </div>

      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-bullet-size': '5px',
          '--swiper-pagination-color': '#fff',
          '--swiper-pagination-bullet-active-width': '10px',
          zIndex: '0',
          maxWidth: '100%',
          height: 'auto',
          top: '0px'
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        pagination={true}
        modules={[Pagination, Autoplay]}
        className="mySwiper w-full rounded-xl lg:rounded-none "
      >
        {newImagesBanner?.map((image, index) => (
          <SwiperSlide key={index} className="w-full px-3 sm:px-0">
            <div className="relative  w-full min-h-[180px] sm:aspect-[16/3] ">
              {' '}
              <Image
                src={image?.src}
                alt={`Slide ${index}`}
                fill
                className="object-cover rounded-2xl sm:rounded-none"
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
