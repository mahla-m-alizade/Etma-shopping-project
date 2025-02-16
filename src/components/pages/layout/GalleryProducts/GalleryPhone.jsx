'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { MdMoreHoriz } from 'react-icons/md';
import { Drawer } from '@material-tailwind/react';
import { GallerySlider } from '@/components/base/slider/GallerySlider';


export const GalleryPhone = ({ Images, open, setOpen, handlerGalleries }) => {

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    // const [open, setOpen] = useState(false);


    const openDrawer = () => setOpen(true);
    const closeDrawer = () => setOpen(false);


    return (

        <div className="lg:hidden">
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
                    Images?.map((image, index) => (
                        <SwiperSlide key={index} style={{ alignContent: 'center' }}>
                            <div
                                className="flex flex-row w-12/12 justify-center  bg-white "
                                onClick={handlerGalleries}>
                                <Image
                                    src={image.main}
                                    width={200}
                                    height={200}
                                    className=" w-[250px] h-[250px] object-contain object-center "
                                    alt={image.name}
                                />
                                <div className="swiper-lazy-preloader swiper-lazy-preloader-white "></div>
                            </div>
                        </SwiperSlide>
                    ))
                }
            </Swiper >
            <Drawer
                placement="bottom"
                open={open}
                onClose={closeDrawer}
                className={` bg-white   mb-0 mt-6  ${open ? '!max-h-screen  fixed p-5 z-50 rounded-t-xl' : 'hidden'} sm:hidden overflow-y-scroll `}
                overlayProps={{
                    className: 'custom-height fixed z-50'
                }}
            >
                <div className="">
                    <div className="">
                        <div className="">

                            <GallerySlider open={open} setOpen={setOpen} Images={Images} />
                        </div>
                    </div>
                </div>
            </Drawer>

        </div>
    )
};