'use client';

import Image from 'next/image';
import React from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const PromotionalSlider = ({ ImagesBanner, SlidesNumber }) => {
  const newImagesBanner = ImagesBanner?.slice(0, SlidesNumber);

  return (
    <div className="w-full">
      <Swiper
        style={{
          '--swiper-navigation-color': '#fff',
          '--swiper-pagination-color': '#fff',
          zIndex: '0',
          maxWidth: '100%',
          height: 'auto',
          // height: '300px',
          top: '0px'
        }}
        loop={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        modules={[Pagination, Autoplay]}
        className="mySwiper w-full"
      >
        {newImagesBanner?.map((image, index) => (
          <SwiperSlide key={index} className="w-full">
            <div className="relative w-full aspect-[16/3]">
              {' '}
              <Image
                src={image?.src}
                alt={`Slide ${index}`}
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PromotionalSlider;
