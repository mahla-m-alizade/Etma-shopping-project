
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
import { GallerySlider } from '../slider/GallerySlider';

export default function ModalGalleries({
    open,
    setOpen,
    Images
}) {


    const [thumbsSwiper, setThumbsSwiper] = useState(null);
    const [swiperRef, setSwiperRef] = useState(null);
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        if (swiperRef) {
            swiperRef.navigation.init();
            swiperRef.navigation.update();
        }

    }, [swiperRef]);



    return (
        <Dialog open={open} onClose={setOpen} className="relative  min-h-screen  z-50">
            <DialogBackdrop
                // transitin
                className="fixed inset-0 bg-black bg-opacity-80"
            />
            <div className="fixed inset-0 z-10 flex items-center justify-center">
                <DialogPanel
                    className="relative transform bg-black w-full  min-h-screen overflow-hidden "
                >

                    <GallerySlider open={open} setOpen={setOpen} Images={Images} />


                </DialogPanel>
            </div>
        </Dialog>
    );
}