
import {
    Dialog,
    DialogBackdrop,
    DialogPanel
} from '@headlessui/react';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import { HiOutlineX } from 'react-icons/hi';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
    MdOutlineKeyboardArrowLeft,
    MdOutlineKeyboardArrowRight
} from 'react-icons/md';

export default function ModalGalleries({
    open,
    setOpen,
    Images
}) {


    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [swiperRef, setSwiperRef] = useState(null);

    useEffect(() => {
        if (swiperRef) {
            swiperRef.navigation.init();
            swiperRef.navigation.update();
        }
    }, [swiperRef]);

    return (
        <Dialog open={open} onClose={setOpen} className="relative z-50">
            <DialogBackdrop
                transitin
                className="fixed inset-0 bg-black bg-opacity-80"
            />
            <div className="fixed inset-0 z-10 flex items-center justify-center">
                <DialogPanel
                    className="relative transform bg-black w-full h-full overflow-hidden"
                >
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="absolute top-4 left-4 text-white z-50"
                    >
                        <HiOutlineX aria-hidden="true" className="h-8 w-8" />
                    </button>
                    <div className="relative h-full flex flex-col justify-between gap-y-36 ">
                        <div className="relative w-full h-full flex flex-grow justify-center items-center mx-auto">
                            <div className="bg-white  w-[500px] h-[500px] flex justify-center items-center">
                                <Swiper
                                    spaceBetween={10}
                                    navigation={{
                                        nextEl: '.custom-next',
                                        prevEl: '.custom-prev',
                                    }}
                                    thumbs={{ swiper: thumbsSwiper }}
                                    modules={[FreeMode, Navigation, Thumbs]}
                                    className="mySwiper2 w-full h-full flex justify-center items-center"
                                >
                                    <div className="custom-prev text-white bg-black bg-opacity-50 hover:bg-opacity-80 border rounded-full w-10 h-10 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer">
                                        <MdOutlineKeyboardArrowLeft size={20} />
                                    </div>
                                    <div className="custom-next text-white bg-black bg-opacity-50 hover:bg-opacity-80 border rounded-full w-10 h-10 flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer">
                                        <MdOutlineKeyboardArrowRight size={20} />
                                    </div>
                                    {
                                        Images?.map((image, index) => (
                                            <SwiperSlide key={index} className="w-full h-full flex justify-center items-center">
                                                <Image
                                                    src={`${image.src}`}
                                                    objectFit="contain"
                                                    width={600}
                                                    height={600}
                                                    className="object-contain w-[300px] h-[300px] flex justify-center items-center mx-auto"
                                                    alt={`${image.name}`}
                                                />
                                            </SwiperSlide>
                                        ))
                                    }
                                </Swiper>
                            </div>
                        </div>


                        {/* { Bottum slider } */}
                        <div className=" w-full h-40 px-1 flex bottom-2 ovierflow-hidden  text-white">
                            <Swiper
                                onSwiper={setThumbsSwiper}
                                // spaceBetween={0}
                                slidesPerView={11}
                                freeMode={true}
                                watchSlidesProgress={true}
                                modules={[FreeMode, Navigation, Thumbs]}
                                className="mySwiper mx-0"
                            >
                                {
                                    Images?.map((image, index) => (
                                        <SwiperSlide key={index} className="flex flex-row justify-between ">
                                            <div className="w-28 h-28 p-1 border rounded-lg bg-white">
                                                <Image
                                                    src={`${image.src}`}
                                                    objectFit="contain"
                                                    width={100}
                                                    height={100}
                                                    className="object-contain w-full h-full"
                                                    alt={`${image.name}`}
                                                />
                                            </div>
                                        </SwiperSlide>

                                    ))
                                }
                            </Swiper>
                        </div>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}