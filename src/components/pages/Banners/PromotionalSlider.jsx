'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const PromotionalSlider = ({ ImagesBanner }) => {

    const [thumbsSwiper, setThumbsSwiper] = useState(null);


    return (
        <div className="">
            <Swiper
                style={{
                    '--swiper-navigation-color': '#fff',
                    '--swiper-pagination-color': '#fff'
                }}
                lazy="true"
                pagination={{ clickable: true }}
                modules={[Pagination]}
                className="mySwiper "
            >
                {
                    ImagesBanner?.map((image, index) => (
                        <SwiperSlide key={index} style={{ alignContent: 'center' }}>
                            <div
                                className="flex flex-row w-12/12 justify-center  bg-white"
                            >
                                <Image
                                    src={image?.src}

                                    width={200}
                                    height={200}
                                    className="w-full object-contain object-center "
                                    alt={image.name}
                                />
                                <div className="swiper-lazy-preloader swiper-lazy-preloader-white "></div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper >
        </div>
    )
}

export default PromotionalSlider;