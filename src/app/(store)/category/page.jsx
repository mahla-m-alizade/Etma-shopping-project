'use client';
import { getGroups } from '@/api/apis';
import BoxLoader from '@/components/base/loaders/BoxLoader';
<<<<<<< HEAD
=======
import Circules from '@/components/pages/categoryCircules/Circules';
>>>>>>> cc2f1a1 (first commit-first branch)
import PromotionalGrid from '@/components/pages/Banners/PromotionalGrid';
import PromotionalSlider from '@/components/pages/Banners/PromotionalSlider';
import CategoryLoading from '@/components/pages/category/CategoryLoading';
import ProductSlider from '@/components/pages/product/ProductSlider';
<<<<<<< HEAD
=======
import IncredibleOffers from '@/components/pages/incredibleOffers/IncredibleOffers';
import AdvertisementBanner from '@/components/pages/advertisementBanner/AdvertisementBanner';
>>>>>>> cc2f1a1 (first commit-first branch)
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import React from 'react';
import img2 from '../../../../public/images/banner/42465d4bc1095a99a7658302bc4e7cfd402f8442_1741184501.webp';
import img from '../../../../public/images/banner/502ec1850193a85f1571772ccaf185481d0771a3_1740982725.webp';
import img6 from '../../../../public/images/banner/71f5535b283c88fb8f4aeb9c51f3a8e8b824ba14_1741498743.webp';
import img5 from '../../../../public/images/banner/7a4824f56ee60743bbd764f4be14de98296bf9aa_1740981418.gif';
import img7 from '../../../../public/images/banner/847c3d366bcb2d95db3a8d2c90df35ef1f7f2c46_1741444442.webp';
import img8 from '../../../../public/images/banner/abcc632ce7e8dc53f700eeff13c051c3b00d58ef_1741181351.webp';
import img3 from '../../../../public/images/banner/b40a3ae2159bb075b56de636216436b78bd7a50a_1739089172.webp';
import img4 from '../../../../public/images/banner/b96f9e019b57abc1955dabb9347e475f2a875523_1741615031.webp';

const ImagesBanner = [
  { id: 1, src: img },
  { id: 2, src: img2 },
  { id: 3, src: img3 },
  { id: 4, src: img4 }
];

const ImagesGridBanner = [
  { id: 5, src: img5 },
  { id: 6, src: img6 },
  { id: 7, src: img7 },
  { id: 8, src: img8 }
];

export default function Store() {
  const { value: businessId } = usePersistentState('businessId') || {};
<<<<<<< HEAD
  const { data: groups, loading } = useFetch(getGroups, { businessId });

  return (
    <div className="flex flex-col justify-center w-full ">
      <div className="w-screen !max-w-full">
        <PromotionalSlider ImagesBanner={ImagesBanner} SlidesNumber={4} />
      </div>

      <div className="mx-auto w-11/12 flex flex-col ">
        <div className="flex items-center border-b border-gray-200 md:pb-6 md:pt-12 pt-8">
          <h1 className="tracking-tight text-gray-900 mt-0 mb-2 text-xl font-semibold">
            {loading ? (
              <BoxLoader className="h-14 w-64" />
            ) : (
              `دسته بندی  محصولات`
            )}
          </h1>
        </div>

        <div className="mt-4 flex justify-center flex-col items-center">
          {loading ? (
            <CategoryLoading />
          ) : groups?.length > 0 ? (
            groups?.map(({ ID, Name, ProductGroup }) => {
              return (
                <React.Fragment key={ID}>
                  <ProductSlider
                    title={Name}
                    productGroup={ProductGroup}
                    key={ID}
                  />
                  {ID % 2 !== 0 && (
                    <div className="w-full">
                      <PromotionalGrid
                        ImagesGridBanner={ImagesGridBanner}
                        SlidesNumber={4}
                        height="h-[200px]"
                      />
                    </div>
                  )}
                  {ID % 2 === 0 && (
                    <div className="w-full">
                      <PromotionalGrid
                        ImagesGridBanner={ImagesGridBanner}
                        SlidesNumber={2}
                        height="h-[300px]"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })
          ) : (
            <p className="text-gray-500">هیچ گروهی یافت نشد.</p>
          )}
        </div>
      </div>
    </div>
=======

  const { data: groups, loading } = useFetch(getGroups, { businessId });

  return (
    <>
      {/* <h1>Category--page.jsx</h1> */}

      <div className="flex flex-col justify-center w-full ">
        <div className="w-screen !max-w-full">
          <PromotionalSlider ImagesBanner={ImagesBanner} SlidesNumber={4} />
        </div>

        <div className="mx-auto w-full lg:w-11/12 flex flex-col ">
          <Circules />
          {loading ? (
            <CategoryLoading />
          ) : (
            <IncredibleOffers fakeData={groups} />
          )}
          {loading ? <CategoryLoading /> : <AdvertisementBanner />}
          <div className="flex items-center border-b border-gray-200 md:pb-6 md:pt-12 pt-8">
            <h1 className="tracking-tight text-gray-900 mt-0 mb-2 text-xl font-semibold">
              {loading ? (
                <BoxLoader className="h-14 w-64" />
              ) : (
                `دسته بندی  محصولات`
              )}
            </h1>
          </div>

          <div className="mt-4 flex justify-center flex-col items-center">
            {loading ? (
              <CategoryLoading />
            ) : groups?.length > 0 ? (
              groups?.map(({ ID, Name, ProductGroup }) => {
                return (
                  <React.Fragment key={ID}>
                    {ID % 2 !== 0 && (
                      <div className="w-full">
                        <PromotionalGrid
                          ImagesGridBanner={ImagesGridBanner}
                          SlidesNumber={4}
                          height="h-[200px]"
                        />
                      </div>
                    )}
                    {ID % 2 === 0 && (
                      <div className="w-full">
                        <PromotionalGrid
                          ImagesGridBanner={ImagesGridBanner}
                          SlidesNumber={2}
                          height="h-[300px]"
                        />
                      </div>
                    )}
                    <ProductSlider
                      title={Name}
                      productGroup={ProductGroup}
                      key={ID}
                    />
                  </React.Fragment>
                );
              })
            ) : (
              <p className="text-gray-500">هیچ گروهی یافت نشد.</p>
            )}
          </div>
        </div>
      </div>
    </>
>>>>>>> cc2f1a1 (first commit-first branch)
  );
}
