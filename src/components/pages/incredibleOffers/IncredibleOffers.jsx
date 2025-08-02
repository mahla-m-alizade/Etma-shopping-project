'use client';
import MoreButton from '@/components/base/buttons/MoreButton';
import { useRouter } from 'next/navigation';
import { Button } from '@material-tailwind/react';
import Image from 'next/image';
import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { useEffect, useState } from 'react';
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight
} from 'react-icons/md';
import { FiArrowLeftCircle } from 'react-icons/fi';
import { Navigation, Pagination, FreeMode } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Timer from './Timer';

function IncredibleOffers({ fakeData }) {
  const incredibleOffers = fakeData[0]?.ProductGroup;

  const data = incredibleOffers.slice(0, 9);
  const router = useRouter();
  const [swiperRef, setSwiperRef] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const uniqueId = `slider-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    if (!swiperRef) return;
    swiperRef.navigation.init();
    swiperRef.navigation.update();

    const updateStates = () => {
      setIsBeginning(swiperRef.isBeginning);
      setIsEnd(swiperRef.isEnd);
    };

    swiperRef.on('slideChange', updateStates);
    swiperRef.on('reachEnd', () => setIsEnd(true));
    swiperRef.on('reachBeginning', () => setIsBeginning(true));
    swiperRef.on('fromEdge', updateStates);

    updateStates();

    return () => {
      swiperRef.off('slideChange', updateStates);
      swiperRef.off('reachEnd');
      swiperRef.off('reachBeginning');
      swiperRef.off('fromEdge', updateStates);
    };
  }, [swiperRef]);

  return (
    <div className="text-2xl mt-4 relative  z-0 items-start  !mx-0 !w-full lg:pt-4 flex justify-center border-none lg:rounded-xl overflow-hidden max-h-[300px] bg-primary">
      <div className="text-white flex flex-col lg:flex-row w-full  justify-center lg:justify-start ">
        <div className="flex flex-row px-4 py-2 lg:hidden lg:flex-col w-full lg:w-2/12 mx-1 justify-between lg:justify-center text-center items-center">
          <div className="flex justify-start gap-4 lg:flex-col">
            <p className="text-sm md:text-md sm:text-xl ">پیشنهاد شگفت انگیز</p>
            <Timer />
          </div>
          <MoreButton
            linkTofunc={() => window.open('/incredibleOffers', '_blank')}
          />
        </div>

        <div className="w-full  flex items-center  rounded-r-xl pr-2 lg:pr-0 ">
          <div
            id={`${uniqueId}-next`}
            className={`hidden lg:flex text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 lg:w-10 lg:h-10  justify-center items-center absolute left-6 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${isEnd ? 'opacity-30 pointer-events-none' : ''}`}
          >
            <MdOutlineKeyboardArrowLeft size={28} />
          </div>

          <div
            id={`${uniqueId}-prev`}
            className={`hidden lg:flex text-primary hover:text-white bg-white hover:bg-primary border rounded-full w-8 h-8 lg:w-10 lg:h-10  justify-center items-center absolute right-6 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${isBeginning ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <MdOutlineKeyboardArrowRight size={28} />
          </div>

          <Swiper
            onSwiper={setSwiperRef}
            freeMode={true}
            speed={800}
            navigation={{
              prevEl: `#${uniqueId}-prev`,
              nextEl: `#${uniqueId}-next`
            }}
            modules={[FreeMode, Pagination, Navigation]}
            className="mySwiper flex items-center h-auto  my-1  divide-x divide-gray-500"
            allowTouchMove={true}
            slidesPerView="auto"
          >
            <SwiperSlide
              key="firstSlide"
              style={{ width: '150px' }}
              className=" hidden lg:flex "
            >
              <div className="flex flex-col items-center w-[150px]  h-[256px]">
                <div className="flex justify-center items-center gap-4 flex-col">
                  <p className="text-sm md:text-md sm:text-xl ">
                    پیشنهاد شگفت انگیز
                  </p>
                  <Timer />
                  <Image
                    src="/images/logo/logo.png"
                    alt="Logo"
                    width={50}
                    height={50}
                    className="p-2 w-16 h-auto "
                  />
                </div>
                <MoreButton
                  linkTofunc={() => window.open('/incredibleOffers', '_blank')}
                />
              </div>
            </SwiperSlide>
            {data?.map(({ MainPhotoLink, Name, ID: id, PriceMemu }, index) => (
              <SwiperSlide
                className={`w-auto max-w-[200px] h-auto flex justify-center items-center z-10  `}
                key={id}
              >
                <div className={`h-auto pl-1 flex items-center justify-center`}>
                  <ProductSliderItem
                    imageUrl={MainPhotoLink}
                    title={Name}
                    PriceMemu={PriceMemu}
                    url={`/category/product/${id}`}
                    index={index}
                  />
                </div>
              </SwiperSlide>
            ))}
            <SwiperSlide
              key="show-more"
              style={{ width: '200px' }}
              className="flex items-center justify-center"
            >
              <Button
                onClick={() => window.open('/incredibleOffers', '_blank')}
                className="w-[150px] h-[192px] sm:h-[224px] lg:h-[256px] rounded-l-xl rounded-r-none border-l-2 bg-white text-black flex flex-col justify-center items-center hover:bg-gray-100 transition"
              >
                <span className="text-secondary ">
                  <FiArrowLeftCircle className="text-5xl" />
                </span>
                <span className="text-sm mt-1">مشاهده همه محصولات</span>
              </Button>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}

export default IncredibleOffers;
