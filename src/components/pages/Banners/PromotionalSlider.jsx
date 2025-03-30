'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import {
  FreeMode,
  Navigation,
  Pagination,
  Thumbs,
  Autoplay
} from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);

  return (
    <div className="w-full h-auto top-0">
      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
          zIndex: '0',
          maxWidth: '100%',
          height: 'auto'
          // height: '250px'
        }}
        lazy="true"
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }} // اضافه کردن autoplay
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper"
      >
        {newImagesBanner?.map((image, index) => (
          <SwiperSlide
            key={index}
            style={{ alignContent: 'center', maxWidth: '100%', height: 'auto' }}
          >
            <div className="flex flex-row w-full justify-center  h-auto">
              <Image
                src={image?.src}
                width={2000}
                height={2000}
                className="w-full h-full object-cover "
                alt={`Slide ${index}`}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PromotionalSlider;
