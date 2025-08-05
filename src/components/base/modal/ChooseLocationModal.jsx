import { Button } from '@material-tailwind/react';
import { useEffect, useState } from 'react';
import { GoChevronLeft } from 'react-icons/go';
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/scrollbar';
import { FreeMode, Navigation, Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import InputTypeBase from '../input/InputTypeBase';

export default function ChooseLocationModal({
  children,
  title = '',
  titleCenter = '',
  open,
  setOpen,
  value,
  setvalue
}) {
  const [searchedword, setSearchedword] = useState('');
  const cities = [
    'تهران',
    'مشهد',
    'اصفهان',
    'شیراز',
    'تبریز',
    'اهواز',
    'کرج',
    'ارومیه',
    'قم',
    'رشت',
    'کرمان',
    'زاهدان',
    'سنندج',
    'بندرعباس',
    'یزد',
    'همدان',
    'گرگان',
    'خرم‌آباد',
    'اردبیل',
    'بوشهر'
  ];

  const [progress, setProgress] = useState(false);
  useEffect(() => {
    if (cities.find((city) => city == searchedword)) {
      setvalue(searchedword);
      setOpen(false);
    }
  }, [searchedword]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={() => setOpen(false)}
      />
      <div className="relative bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium">{title}</h2>
          <button
            onClick={() => setOpen(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col w-full justify-start gap-4 overflow-y-auto">
          <div className="w-full ">
            <InputTypeBase
              type="text"
              value={searchedword}
              onChange={(value) => setSearchedword(value)}
              id="location-search"
              className="w-full text-xs text-gray-900 bg-white lg:text-base border-0 border-b-2 border-gray-900 focus:ring-0 focus:border-gray-900 relative !z-50"
              placeholder="جستجو در استان ها و شهر های ایران"
              autoComplete="off"
              className={'border-none bg-gray-100 rounded-lg'}
            />
          </div>
          <p className="text-start text-neutral-700">
            برای مشاهده تخفیف‌ها و کالا‌های قابل ارسال به شهرتان، آن را انتخاب
            کنید.
          </p>

          {/* شهر های پرتکرار */}
          <div className="flex flex-col justify-start">
            <p className="text-start font-bold text-neutral-700">
              شهر های پرتکرار
            </p>
            <div className="flex justify-start gap-3 w-full relative">
              <div
                className={`swiper-button-next  hidden lg:flex text-colorIcon  bg-white hover:text-colorIconHigh border rounded-full lg:w-10 lg:h-10  justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${progress == 1 ? 'opacity-0' : ''} `}
              >
                <MdOutlineKeyboardArrowLeft size={28} />
              </div>

              <div
                className={`swiper-button-prev hidden  lg:flex text-colorIcon  bg-white hover:text-colorIconHigh border rounded-full lg:w-10 lg:h-10  justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${progress == 0 ? 'opacity-0' : ''}`}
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
                modules={[Scrollbar, FreeMode, Navigation]}
                freeMode={true}
                style={{ width: 'full', height: 'auto' }}
                slidesPerView={5.5}
                className="flex justify-start bg-white"
              >
                {cities.map((city, index) => (
                  <SwiperSlide key={index} className="bg-white">
                    <Button
                      className="w-full m-0 p-0 bg-white text-neutral-700 shadow-none "
                      onClick={() => {
                        setvalue(city);
                        setOpen(false);
                      }}
                    >
                      <div className="mx-1 my-1 border w-auto flex justify-center border-1 whitespace-nowrap h-10 items-center rounded-full px-2 py-1 text-sm">
                        <p className="w-auto"> {city}</p>
                        <GoChevronLeft />
                      </div>
                    </Button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          {/* third part */}
          <div className="flex flex-col overflow-y-auto pt-3">
            {cities.map((city) => (
              <Button
                key={city}
                className="w-full m-0 p-0 bg-white text-black shadow-none"
                onClick={() => {
                  setvalue(city);
                  setOpen(false);
                }}
              >
                <div className="flex justify-between items-center py-2 border-b-1">
                  <p className="font-bold">{city}</p>
                  <GoChevronLeft />
                </div>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
