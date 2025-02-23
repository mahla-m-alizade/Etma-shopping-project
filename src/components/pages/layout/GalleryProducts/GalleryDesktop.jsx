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
import ModalGalleries from '@/components/base/modal/modalGalleries';






export const GalleryDesktop = ({ Images }) => {

    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [openModal, setOpenModal] = useState(false);


    const handlerGalleries = () => {
        setOpenModal(true)
    }




    return (


        <div className="hidden lg:block">
            <div>
                <div
                    key={Images[0].id}
                    className="aspect-square  flex justify-center items-center pt-4"

                >
                    <Image
                        src={Images[0].src}
                        width={100}
                        height={100}
                        className="h-60 w-60  flex justify-center items-center object-contain object-center group-hover:opacity-75 rounded-lg  m-auto "
                        alt={Images[0].name}
                    />
                </div>
            </div>

            {/* Bottom slider */}
            <div className="flex flex-row gap-2 w-full items-center mt-4">
                <div className="flex flex-row h-30 w-full">
                    <div
                        className='w-full flex gap-2'
                    >
                        <div>
                            <div className="flex justify-center  items-center w-20 h-20  border border-gray-200 rounded overflow-hidden" >
                                <Image
                                    src={Images[0].src}
                                    width={100}
                                    height={100}
                                    className="aspect-square object-contain"
                                    alt={Images[0].name}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-center  items-center w-20 h-20  border border-gray-200 rounded overflow-hidden" >
                                <Image
                                    src={Images[1].src}
                                    width={100}
                                    height={100}
                                    className="aspect-square object-contain"
                                    alt={Images[1].name}
                                />
                            </div>
                        </div>
                        {Images.length > 3 && Images[2] && (
                            <div className="flex justify-center  items-center w-20 h-20 border border-gray-200 rounded text-white relative" onClick={handlerGalleries} >
                                <Image
                                    src={Images[3].src}
                                    width={100}
                                    height={100}
                                    className="aspect-square object-contain filter blur-md"
                                    alt={Images[2].name || 'Gallery image'}
                                />
                                <span className="text-xl text-gray-600 font-semibold absolute">
                                    <MdMoreHoriz className="w-6 h-6 text-[var(--color-icon-high-emphasis)]" />
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <ModalGalleries open={openModal} setOpen={setOpenModal} Images={Images} />

        </div>
    )
};