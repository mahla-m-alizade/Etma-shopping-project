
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



export const GalleryPhone = ({ Images }) => {



    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [openDrawel, setOpenDrawel] = useState(false);




    const handlerDrawel = () => {
        setOpenDrawel(true)
    }

    const openDrawer = () => setOpenDrawel(true);
    const closeDrawer = () => setOpenDrawel(false);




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

                                onClick={handlerDrawel}>
                                <Image
                                    src={image?.src}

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
                open={openDrawel}
                onClose={closeDrawer}
                className={`w-full ${openDrawel ? ' !max-h-screen p-5 !z-[9999] rounded-t-xl bg-black ' : 'hidden'} overflow-y-scroll `}
                overlayProps={{
                    className: '!z-[9999] '
                }}
            >
                <div className=" z-50">
                    <GallerySlider open={openDrawel} setOpen={setOpenDrawel} Images={Images} />

                </div>
            </Drawer>

        </div>
    )
};