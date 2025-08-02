'use client';

import Image from 'next/image';
import React from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
<<<<<<< HEAD

const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);

  return (
    <div className="w-full">
=======
import { FiChevronRight, FiChevronLeft } from 'react-icons/fi';
import { Button, Menu, MenuHandler, MenuList } from '@material-tailwind/react';
import { useRef } from 'react';
const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);
  const swiperRef = useRef(null);
  return (
    <div className="w-full relative  z-0 min-h-[180px]">
      <div className="absolute z-10 bottom-5 flex items-center gap-3 sm:gap-6 mx-6 sm:mx-8">
        {' '}
        <Button
          className="bg-white border  border-gray-300 rounded-full w-6 h-6 p-0 flex items-center justify-center"
          onClick={() => swiperRef.current.slidePrev()}
        >
          <FiChevronRight className="w-4 h-4 text-gray-600" />{' '}
        </Button>
        <Button
          className="bg-white  border border-gray-300 rounded-full w-6 h-6 p-0 flex items-center justify-center"
          onClick={() => swiperRef.current.slideNext()}
        >
          <FiChevronLeft className="w-4 h-4 text-gray-600" />
        </Button>
      </div>

>>>>>>> cc2f1a1 (first commit-first branch)
      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
          zIndex: '0',
          maxWidth: '100%',
          height: 'auto',
          top: '0px'
        }}
<<<<<<< HEAD
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper w-full"
      >
        {newImagesBanner?.map((image, index) => (
          <SwiperSlide key={index} className="w-full">
            <div className="relative w-full aspect-[16/3]">
=======
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper w-full rounded-xl lg:rounded-none "
      >
        {newImagesBanner?.map((image, index) => (
          <SwiperSlide key={index} className="w-full px-3 sm:px-0">
            <div className="relative  w-full min-h-[180px] sm:aspect-[16/3] ">
>>>>>>> cc2f1a1 (first commit-first branch)
              {' '}
              <Image
                src={image?.src}
                alt={`Slide ${index}`}
                fill
<<<<<<< HEAD
                className="object-cover"
                sizes="100vw"
=======
                className="object-cover rounded-2xl sm:rounded-none"
                sizes="100vw "
>>>>>>> cc2f1a1 (first commit-first branch)
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PromotionalSlider;
