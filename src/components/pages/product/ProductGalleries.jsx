'use client'


import Image from 'next/image';
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
import BoxLoader from '@/components/base/loaders/BoxLoader';

const ProductGalleries = ({ main, loading }) => {

  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const Images = [
    { id: 1, name: 'image-1', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` }
  ];


  return (
    <div className="w-full lg:w-4/12 flex flex-col h-auto text-center">
      <div className="w-12/12 lg:w-9/12 text-center">
        {typeof window !== 'undefined' && window.innerWidth > 1024 ? (
          <div>
            <Swiper
              spaceBetween={10}
              thumbs={{ swiper: thumbsSwiper }}
              modules={[FreeMode, Navigation, Thumbs]}
              className="mySwiper2"
            >
              {Images.map((image, index) => (
                <SwiperSlide key={index} className="aspect-square">
                  {
                    loading ?
                      <BoxLoader width='item' variant='item' />
                      :
                      <Image
                        src={main}
                        width={100}
                        height={100}
                        objectFit="cover"
                        className="h-full w-full object-contain object-center group-hover:opacity-75 rounded-lg bg-black "
                        alt={`${image.name}`}
                      />
                  }
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Bottom slider */}
            <div className="flex flex-row min-h-10 w-10/12 text-center mt-4">
              <div className="flex flex-row w-8/12 md:w-full md:h-30">
                <Swiper
                  onSwiper={setThumbsSwiper}
                  spaceBetween={10}
                  slidesPerView={3}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper2 w-full h-100"
                >
                  {
                    Images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <div className="flex flex-row aspect-square w-4/12 md:w-full md:h-16 border border-gray-400 rounded m-1 overflow-hidden ">
                          {
                            loading
                              ?
                              <BoxLoader width='item' variant='item' />
                              :
                              <Image
                                src={main}
                                objectFit="cover"
                                width={100}
                                height={100}
                                className="h-15 w-15 aspect-square object-contain object-center group-hover:opacity-75"
                                alt={`${image.name}`}
                              />
                          }

                        </div>
                      </SwiperSlide>
                    ))
                  }
                </Swiper>
              </div>
            </div>
          </div>
        ) : (
          <>
            <Swiper
              pagination={true}
              style={{
                '--swiper-navigation-color': '#fff',
                '--swiper-pagination-color': '#fff'
              }}
              lazy="true"
              pagination={{
                clickable: true
              }}
              modules={[Pagination]}
              className="mySwiper"
            >
              {Images.map((image, index) => (
                <SwiperSlide key={index} style={{ alignContent: 'center' }}>
                  {
                    loading
                      ?
                      <BoxLoader width='item' variant='item' />
                      :

                      <div className="flex flex-row w-12/12 justify-center md:w-full bg-black ">
                        <Image
                          src={main}
                          objectFit="cover"
                          width={100}
                          height={100}
                          className="object-contain object-center group-hover:opacity-75"
                          alt={`${image.name}`}
                        />
                        <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>
                      </div>
                  }
                </SwiperSlide>
              ))}
            </Swiper>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductGalleries;

