import Image from 'next/image';
import { useEffect, useState } from 'react';
import { HiOutlineX } from 'react-icons/hi';
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export const GallerySlider = ({ open, setOpen, Images }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [swiperRef, setSwiperRef] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (swiperRef) {
      swiperRef.navigation.init();
      swiperRef.navigation.update();
    }
  }, [swiperRef]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="absolute top-4 left-4 text-white z-50"
      >
        <HiOutlineX aria-hidden="true" className="h-8 w-8" />
      </button>
      <div className="h-screen flex flex-col items-center justify-between gap-4">
        <div className="w-full h-5/6 flex flex-col items-center justify-center ">
          <div className="bg-white w-[280px] h-[280px] md:w-[500px] md:h-[500px] flex justify-center items-center">
            <Swiper
              spaceBetween={10}
              navigation={{
                nextEl: '.custom-next',
                prevEl: '.custom-prev'
              }}
              thumbs={{ swiper: thumbsSwiper }}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              modules={[FreeMode, Navigation, Thumbs]}
              className="mySwiper2 w-full h-full flex justify-center items-center"
            >
              <div
                className={`custom-prev text-black bg-white shadow-card rounded-full w-10 h-10 flex justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${activeIndex === 0 && 'hidden'} `}
              >
                <MdOutlineKeyboardArrowLeft size={20} />
              </div>
              <div
                className={`custom-next  text-black bg-white shadow-card rounded-full w-10 h-10 flex justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer  ${activeIndex === Images.length - 1 && 'hidden'}`}
              >
                <MdOutlineKeyboardArrowRight size={20} />
              </div>

              {Images?.map((image, index) => (
                <SwiperSlide
                  key={index}
                  className="w-full h-full flex justify-center items-center overflow-hidden"
                >
                  <Image
                    src={`${image.src}`}
                    objectFit="contain"
                    width={600}
                    height={600}
                    className="object-contain w-[300px] h-[300px] flex justify-center items-center mx-auto"
                    alt={`${image.name}`}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        <div className="w-full h-1/6 bottom-4 px-1  flex justify-center items-center  text-white fixed ">
          <Swiper
            onSwiper={setThumbsSwiper}
            style={{
              maxWidth: '40%',
              height: 'auto'
            }}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper"
          >
            {Images?.map((image, index) => (
              <SwiperSlide
                key={index}
                className=" w-12/12 h-full flex flex-row justify-between mx-2 md:mx-3 lg:mx-0"
              >
                <div className="w-12/12 h-full lg:w-24 lg:h-24 md:w-20 md:h-20 p-1 border rounded-lg bg-white">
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
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};
