import ProductSliderItem from '@/components/pages/product/ProductSliderItem';
import { useState } from 'react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const ProductSlider = ({ title, productGroup }: any) => {
  const [swiperRef, setSwiperRef] = useState(null);
  console.log({ productGroup });

  return (
    <div className="my-8 p-4 text-xs text-gray-700 bg-gray-50 border border-1 border-gray-300 rounded-lg shadow">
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
          className="mySwiper h-44 my-0"
          breakpoints={{
            320: {
              slidesPerView: 1.5,
              spaceBetween: 2
            },
            640: {
              slidesPerView: 2.5,
              spaceBetween: 5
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
          {productGroup?.map(({ MainPhotoLink, Name, ID, PriceMemu }: any) => (
            <SwiperSlide className="w-full h-full" key={ID}>
              <ProductSliderItem
                imageUrl={MainPhotoLink}
                title={Name}
                PriceMemu={PriceMemu}
                url={`/category/product/${ID}`}
                key={ID}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ProductSlider;
