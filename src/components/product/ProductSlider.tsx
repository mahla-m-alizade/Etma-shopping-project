import { useState } from 'react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import CategoryItems from '../../layout/common/category/drawer/CategoryItems';

const ProductSlider = ({ title }: any) => {
  const [swiperRef, setSwiperRef] = useState(null);

  const sliderItems = [
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    },
    {
      imageUrl: `https://static.etma.ir/UserFiles/etmashop/Images/Banner/202311131419284802.png?w=70&h=70`,
      title: 'لباس آستین کوتاه',
      url: '/category/product/1'
    }
  ];

  return (
    <div className="my-8 p-8 text-xs text-gray-700 bg-gray-50 border border-1 border-gray-300 rounded-lg shadow">
      <div className="w-full">
        <div className="flex w-full justify-between">
          <div>
            <h2 className="text-black text-base font-semibold">{title}</h2>
          </div>
        </div>
        <Swiper
          onSwiper={setSwiperRef}
          centeredSlides={true}
          loop={true}
          navigation={true}
          modules={[Pagination, Navigation]}
          className="mySwiper h-24 my-0"
          breakpoints={{
            320: {
              slidesPerView: 1.1,
              spaceBetween: 4
            },
            640: {
              slidesPerView: 2.1,
              spaceBetween: 10
            },
            768: {
              slidesPerView: 4,
              spaceBetween: 10
            },
            1024: {
              slidesPerView: 6.5,
              spaceBetween: 10
            }
          }}
        >
          {sliderItems.map(({ imageUrl, title, url }) => (
            <SwiperSlide className="w-full h-full">
              <CategoryItems imageUrl={imageUrl} title={title} url={url} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductSlider;
