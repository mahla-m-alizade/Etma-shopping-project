'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);

  return (
    <div className="w-full top-0">
      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
          maxWidth: '100%',
          height: 'auto'
        }}
        lazy="true"
        loop={true}
        pagination={{ clickable: true }}
        modules={[Pagination]}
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
                className="w-full h-full inline-block object-cover "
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
