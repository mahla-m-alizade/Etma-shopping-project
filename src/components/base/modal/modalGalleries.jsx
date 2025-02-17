
// import {
//     Dialog,
//     DialogBackdrop,
//     DialogPanel
// } from '@headlessui/react';
// import Image from 'next/image';
// import { useRef, useState, useEffect } from 'react';
// import { HiOutlineX } from 'react-icons/hi';
// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/navigation';
// import 'swiper/css/thumbs';
// import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import {
//     MdOutlineKeyboardArrowLeft,
//     MdOutlineKeyboardArrowRight
// } from 'react-icons/md';
// import { GallerySlider } from '../slider/GallerySlider';

// export default function ModalGalleries({
//     open,
//     setOpen,
//     Images
// }) {


//     const [thumbsSwiper, setThumbsSwiper] = useState(null);
//     const [swiperRef, setSwiperRef] = useState(null);
//     const [activeIndex, setActiveIndex] = useState(0)

//     useEffect(() => {
//         if (swiperRef) {
//             swiperRef.navigation.init();
//             swiperRef.navigation.update();
//         }

//     }, [swiperRef]);



//     return (
//         <Dialog open={open} onClose={setOpen} className="relative  min-h-screen  z-50">
//             <DialogBackdrop
//                 transitin
//                 className="fixed inset-0 bg-black bg-opacity-80"
//             />
//             <div className="fixed inset-0 z-10 flex items-center justify-center">
//                 <DialogPanel
//                     className="relative transform bg-black w-full  min-h-screen overflow-hidden "
//                 >
//                     <button
//                         type="button"
//                         onClick={() => setOpen(false)}
//                         className="absolute top-4 left-4 text-white z-50"
//                     >
//                         <HiOutlineX aria-hidden="true" className="h-8 w-8" />
//                     </button>
//                     <div className="h-full">
//                         <div className="w-full flex flex-col items-center justify-center h-screen md:h-full md:mt-4">
//                             <div className="bg-white w-[270px] h-[270px]   md:w-[500px] md:h-[500px] flex justify-center items-center">
//                                 <Swiper
//                                     spaceBetween={10}
//                                     navigation={{
//                                         nextEl: '.custom-next',
//                                         prevEl: '.custom-prev'
//                                     }}
//                                     thumbs={{ swiper: thumbsSwiper }}
//                                     onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
//                                     modules={[FreeMode, Navigation, Thumbs]}
//                                     className="mySwiper2 w-full h-full flex justify-center items-center"
//                                 >
//                                     <div className={`custom-prev text-black bg-white shadow-card rounded-full w-10 h-10 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${activeIndex === 0 && 'hidden'} `}>
//                                         <MdOutlineKeyboardArrowLeft size={20} />
//                                     </div>
//                                     <div className={`custom-next  text-black bg-white shadow-card rounded-full w-10 h-10 flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer  ${activeIndex === Images.length - 1 && 'hidden'}`}>
//                                         <MdOutlineKeyboardArrowRight size={20} />
//                                     </div>
//                                     {
//                                         Images?.map((image, index) => (
//                                             <SwiperSlide key={index} className="w-full h-full flex justify-center items-center">
//                                                 <Image
//                                                     src={`${image.src}`}
//                                                     objectFit="contain"
//                                                     width={600}
//                                                     height={600}
//                                                     className="object-contain w-[300px] h-[300px] flex justify-center items-center mx-auto"
//                                                     alt={`${image.name}`}
//                                                 />
//                                             </SwiperSlide>
//                                         ))
//                                     }
//                                 </Swiper>
//                             </div>
//                         </div>


//                         {/* { Bottum slider } */}
//                         <div className=" w-full h-28 bottom-1 px-1 flex   text-white fixed">
//                             <Swiper
//                                 onSwiper={setThumbsSwiper}
//                                 // spaceBetween={10}
//                                 slidesPerView={11}
//                                 freeMode={true}
//                                 watchSlidesProgress={true}
//                                 modules={[FreeMode, Navigation, Thumbs]}
//                                 className="mySwiper"
//                             >
//                                 {
//                                     Images?.map((image, index) => (
//                                         <SwiperSlide key={index} className="flex flex-row justify-between mx-2 md:mx-3 lg:mx-0">
//                                             <div className="w-12 h-12 lg:w-24 lg:h-24 md:w-20 md:h-20 p-1 border rounded-lg bg-white">
//                                                 <Image
//                                                     src={`${image.src}`}
//                                                     objectFit="contain"
//                                                     width={100}
//                                                     height={100}
//                                                     className="object-contain w-full h-full"
//                                                     alt={`${image.name}`}
//                                                 />
//                                             </div>
//                                         </SwiperSlide>

//                                     ))
//                                 }
//                             </Swiper>
//                         </div>
//                     </div>
//                 </DialogPanel>
//             </div>
//             {/* <GallerySlider open={open} setOpen={setOpen} Images={Images} /> */}
//         </Dialog>
//     );
// }



// ===================================================================================================================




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