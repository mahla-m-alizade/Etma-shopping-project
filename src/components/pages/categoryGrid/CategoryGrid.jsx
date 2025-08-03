'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Grid, Scrollbar, FreeMode, Navigation } from 'swiper/modules';
import Image from 'next/image';
import { useState } from 'react';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/scrollbar';
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';

const CategoryGrid = () => {
  const alt = [
    'موبایل',
    'خانه و آشپزخانه',
    'خودرو و موتورسیکلت',
    'لپ تاپ',
    'لوازم خانگی برقی',
    'آرایشی بهداشتی',
    'ابزارآلات و تجهیزات',
    'مد و پوشاک',
    'طلا و نقره',
    'تجهیزات پزشکی و سلامت',
    'کتاب لوازم تحریر و هنر',
    'ورزش و سفر',
    'کارت هدیه وگیفت کارت',
    'سوپر مارکت آنلاین',
    'کودک و نوزاد',
    'محصولات بومی و محلی'
  ];
  const fakeData = Array.from({ length: 16 }, (_, index) => ({
    key: `${index}`,
    alt: `${alt[index]}`,
    imageSrc: `/images/CategoryGrid/${index + 1}.jpg`
  }));

  const [progress, setProgress] = useState(false);

  return (
    <div className=" px-0 py-3 lg:pb-10 !w-full h-auto relative">
      <h3 className="text-center mb-2 text-lg lg:text-xl font-bold ">
        خرید بر اساس دسته بندی
      </h3>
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
        navigation={{
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev'
        }}
        modules={[Grid, Scrollbar, FreeMode, Navigation]}
        freeMode={true}
        grid={{ rows: 3, fill: 'row' }}
        style={{ width: 'auto', height: 'auto' }}
        slidesPerView={3.5}
        breakpoints={{
          1024: {
            slidesPerView: 7.5,
            grid: { rows: 2, fill: 'row' }
          },
          0: {
            slidesPerView: 3.5,
            grid: { rows: 3, fill: 'row' }
          }
        }}
      >
        {fakeData.map(({ key, alt, imageSrc }) => (
          <SwiperSlide key={key}>
            <div className="flex flex-col gap-2 w-auto h-40 justify-center items-center ">
              <Image src={imageSrc} alt={alt} width={90} height={90} />
              <p className="font-bold text-xs">{alt}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CategoryGrid;
