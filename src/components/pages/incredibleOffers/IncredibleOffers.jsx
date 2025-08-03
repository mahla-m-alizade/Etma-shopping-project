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
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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
    <div className="text-2xl mt-4 relative  z-0 items-start !w-full flex justify-center border-none lg:rounded-xl overflow-hidden ">
      <div className="text-white flex flex-col items-center w-full  justify-start lg:justify-center h-[300px] bg-primary ">
        <div className="flex flex-row pt-5 px-5 pb-3 lg:hidden  w-full h-auto justify-between  text-center items-center">
          <div className="flex justify-start items-center gap-2  max-h-[26px]">
            <Image
              src="/images/logo/logo.png"
              alt="Logo"
              width={24}
              height={24}
              className="py-2 w-6 h-auto "
            />
            <p className="text-xl font-bold"> شگفت انگیز</p>
            <Timer />
          </div>
          <MoreButton
            linkTofunc={() => window.open('/incredibleOffers', '_blank')}
          />
        </div>

        <div className="w-full !h-[220px] lg:!h-[255px]  flex items-start  rounded-r-xl pr-5 lg:pr-0 ">
          <div
            id={`${uniqueId}-next`}
            className={`hidden lg:flex text-colorIcon  bg-white hover:text-colorIconHigh border rounded-full w-8 h-8 lg:w-10 lg:h-10  justify-center items-center absolute left-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${isEnd ? 'opacity-30 pointer-events-none' : ''}`}
          >
            <MdOutlineKeyboardArrowLeft size={28} />
          </div>

          <div
            id={`${uniqueId}-prev`}
            className={`hidden lg:flex text-colorIcon  bg-white hover:text-colorIconHigh border border-colorIcon rounded-full w-8 h-8 lg:w-10 lg:h-10  justify-center items-center absolute right-2 top-1/2 transform -translate-y-1/2 z-10 cursor-pointer ${isBeginning ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <MdOutlineKeyboardArrowRight size={28} />
          </div>

          <Swiper
            onSwiper={setSwiperRef}
            slidesPerView="auto"
            freeMode={true}
            speed={800}
            spaceBetween={2}
            style={{ width: 'auto', height: 'auto' }}
            navigation={{
              prevEl: `#${uniqueId}-prev`,
              nextEl: `#${uniqueId}-next`
            }}
            modules={[FreeMode, Pagination, Navigation]}
            className="mySwiper w-[130px] !h-[220px] lg:w-[162px] lg:!h-[255px]   my-auto divide-x divide-gray-500"
            allowTouchMove={true}
            slidesPerView="auto"
          >
            {isDesktop && (
              <SwiperSlide
                key="firstSlide"
                style={{ width: 'auto', height: 'auto' }}
                className="lg:flex m-0 flex items-center content-center"
              >
                <div className="flex flex-col justify-around items-center w-[162px] h-[255px] px-8 ">
                  <div className="flex justify-center items-center gap-4 flex-col">
                    <p className="text-2xl ">پیشنهاد شگفت انگیز</p>
                    <Timer />
                    <Image
                      src="/images/logo/logo.png"
                      alt="Logo"
                      width={80}
                      height={80}
                      className="p-2 w-[80px] h-auto "
                    />
                  </div>
                  <MoreButton
                    linkTofunc={() =>
                      window.open('/incredibleOffers', '_blank')
                    }
                  />
                </div>
              </SwiperSlide>
            )}
            {data?.map(({ MainPhotoLink, Name, ID: id, PriceMemu }, index) => (
              <SwiperSlide
                style={{ width: 'auto', height: 'auto' }}
                className={` w-[130px] !h-[220px] lg:w-[162px] !lg:h-[245px] flex justify-center content-center  items-center z-10  `}
                key={id}
              >
                <div
                  className={`  w-[130px] h-[220px] lg:w-[162px] lg:h-[255px] flex items-center justify-center `}
                >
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
              className="flex items-center content-center ml-8 justify-center"
            >
              <Button
                onClick={() => window.open('/incredibleOffers', '_blank')}
                className=" w-[130px] h-[220px] lg:w-[162px] lg:h-[255px] rounded-l-xl rounded-r-none border-l-2 bg-white text-black flex flex-col justify-center items-center hover:bg-gray-100 transition"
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
