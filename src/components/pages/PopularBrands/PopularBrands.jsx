import { Swiper, SwiperSlide } from 'swiper/react';
import { Scrollbar, Navigation } from 'swiper/modules';
import { FreeMode } from 'swiper/modules';
import Image from 'next/image';
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/scrollbar';
import { useState } from 'react';
import Link from 'next/link';
const PopularBrands = () => {
  const [progress, setProgress] = useState(false);
  const fakeData = Array.from({ length: 23 }, (_, index) => ({
    idx: `${index}`,
    imageSrc: `/images/PopularBrands/${index + 1}.png`
  }));

  return (
    <div className="w-full py-6 lg:border lg:rounded-xl lg:border-neutral-300 lg:relative overflow-hidden">
      <p className="text-center font-medium text-xl"> محبوب ترین برند ها </p>
      {/* sm,md screen: */}
      <div className=" lg:hidden mt-3 overflow-x-auto no-scrollbar whitespace-nowrap px-4 py-4  s">
        {fakeData.map(({ imageSrc, idx }) => (
          <div
            key={idx}
            className={`${idx == 0 ? 'border-none' : ' border-r'} inline-block border-neutral-200 px-4 py-1 w-[102px]  h-[78px]   justify-center`}
          >
            <Image src={imageSrc} alt={idx} width={70} height={70} priority />
          </div>
        ))}
      </div>

      {/*  large screen: */}
      <div className="overflow-hidden hidden w-full h-[118px] lg:flex px-0 relative  mt-3">
        <div
          className={`swiper-button-next  hidden lg:flex text-colorIcon  bg-white hover:text-colorIconHigh border rounded-full lg:w-10 lg:h-10  justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${progress == 1 ? 'opacity-0' : ''} `}
        >
          <MdOutlineKeyboardArrowLeft size={28} />
        </div>

        <div
          className={`swiper-button-prev hidden  lg:flex text-colorIcon  bg-white hover:text-colorIconHigh border border-colorIcon rounded-full lg:w-10 lg:h-10  justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${progress == 0 ? 'opacity-0' : ''}`}
        >
          <MdOutlineKeyboardArrowRight size={28} />
        </div>
        <Swiper
          onProgress={(swiper, progress) => {
            setProgress(progress);
          }}
          modules={[Scrollbar, FreeMode, Navigation]}
          freeMode={true}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev'
          }}
          style={{ width: 'auto', height: '118px' }}
          slidesPerView={8.15}
          className="flex items-center z-0 overflow-hidden "
        >
          {fakeData.map(({ idx, imageSrc }) => (
            <SwiperSlide key={idx} style={{ width: 'auto' }}>
              <Link
                href={'/'}
                className={`${idx == 0 ? 'border-r-none' : ' border-r'} flex items-center justify-center border-neutral-200 overflow-hidden py-1 w-full h-full`}
              >
                <Image
                  src={imageSrc}
                  alt={idx}
                  width={110}
                  height={110}
                  className="bg-transparent"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default PopularBrands;
