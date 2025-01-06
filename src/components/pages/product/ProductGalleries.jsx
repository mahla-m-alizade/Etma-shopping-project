// 'use client'

// import Image from 'next/image';
// import React, { useEffect, useRef, useState } from 'react';
// // Import Swiper React components
// import { Swiper, SwiperSlide } from 'swiper/react';
// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/navigation';
// import 'swiper/css/thumbs';
// // Import required modules
// import { FreeMode, Navigation, Thumbs, Pagination } from 'swiper/modules';





// const ProductGalleries = ({ main }) => {
//   const [thumbsSwiper, setThumbsSwiper] = useState(null);
//   const [loading, setLoading] = useState(true)

//   const Images = [
//     { id: 1, name: 'image-1', src: `${main}` },
//     { id: 2, name: 'image-2', src: `${main}` },
//     { id: 3, name: 'image-3', src: `${main}` },
//     { id: 4, name: 'image-4', src: `${main}` },
//   ];

//   useEffect(() => {
//     if (main) {
//       setLoading(false)
//     }
//   }, [])

//   return (
//     <div className="w-full lg:w-4/12 flex flex-col h-auto text-center">
//       <div className=" w-12/12 lg:w-9/12 text-center ">
//         {typeof window !== 'undefined' && window.innerWidth > 1024 ? (
//           <div>
//             <Swiper
//               spaceBetween={10}
//               thumbs={{ swiper: thumbsSwiper }}
//               modules={[FreeMode, Navigation, Thumbs]}
//               className="mySwiper2"
//             >
//               {Images.map((image, index) => (
//                 <SwiperSlide key={index} className="aspect-square">
//                   <Image
//                     src={main}
//                     width={100}
//                     height={100}
//                     objectFit="cover"
//                     className="h-full w-full object-contain object-center group-hover:opacity-75 rounded-lg bg-black "
//                     alt={`${image.name}`}
//                   />
//                 </SwiperSlide>
//               ))}
//             </Swiper>

//             {/* Bottom slider */}
//             <div className="flex flex-row min-h-10 w-10/12 text-center mt-4">
//               <div className="flex flex-row w-8/12 md:w-full md:h-30">
//                 <Swiper
//                   onSwiper={setThumbsSwiper}
//                   spaceBetween={10}
//                   slidesPerView={3}
//                   freeMode={true}
//                   watchSlidesProgress={true}
//                   modules={[FreeMode, Navigation, Thumbs]}
//                   className="mySwiper2 w-full h-100"
//                 >
//                   {Images.map((image, index) => (
//                     <SwiperSlide key={index}>
//                       <div className="flex flex-row aspect-square  w-4/12 md:w-full md:h-16 border border-gray-400 rounded m-1">
//                         <Image
//                           src={main}
//                           // layout="fill"
//                           objectFit="cover"
//                           width={100}
//                           height={100}
//                           className="h-15 w-15 aspect-square object-contain object-center group-hover:opacity-75"
//                           alt={`${image.name}`}
//                         />
//                       </div>
//                     </SwiperSlide>
//                   ))}
//                 </Swiper>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <>
//             <Swiper

//               pagination={true}
//               style={{
//                 '--swiper-navigation-color': '#fff',
//                 '--swiper-pagination-color': '#fff',
//               }}
//               lazy="true"
//               pagination={{
//                 clickable: true,
//               }}
//               modules={[Pagination]}
//               className="mySwiper"

//             >
//               {Images.map((image, index) => (
//                 <SwiperSlide key={index} style={{ "align-content": "center" }}>
//                   <div className="flex flex-row w-12/12 justify-center md:w-full bg-black ">
//                     <Image
//                       src={main}
//                       objectFit="cover"
//                       width={100}
//                       height={100}
//                       className="object-contain object-center group-hover:opacity-75"
//                       alt={`${image.name}`}
//                     />
//                     <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>

//                   </div>
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductGalleries;


// ======================================================================================================================================

'use client'

import Image from 'next/image';
import React, { useEffect, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
// Import required modules
import { FreeMode, Navigation, Thumbs, Pagination } from 'swiper/modules';

// اضافه کردن اسکلتون
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const ProductGalleries = ({ main }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [loading, setLoading] = useState(true);

  const Images = [
    { id: 1, name: 'image-1', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
  ];

  useEffect(() => {
    if (main) {
      setLoading(false); // زمانی که تصویر بارگذاری شد، لودینگ غیرفعال شود
    }
  }, [main]);

  return (
    <div className="w-full lg:w-4/12 flex flex-col h-auto text-center">
      <div className="w-12/12 lg:w-9/12 text-center">
        {typeof window !== 'undefined' && window.innerWidth > 1024 ? (
          <div>
            {loading ? (
              <Skeleton height={300} width="100%" baseColor="#e0e0e0" highlightColor="#FAFAFA" />
            ) : (
              <Swiper
                spaceBetween={10}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[FreeMode, Navigation, Thumbs]}
                className="mySwiper2"
              >
                {Images.map((image, index) => (
                  <SwiperSlide key={index} className="aspect-square">
                    <Image
                      src={main}
                      width={100}
                      height={100}
                      objectFit="cover"
                      className="h-full w-full object-contain object-center group-hover:opacity-75 rounded-lg bg-black "
                      alt={`${image.name}`}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            {/* Bottom slider */}
            <div className="flex flex-row min-h-10 w-10/12 text-center mt-4">
              <div className="flex flex-row w-8/12 md:w-full md:h-30">
                <Swiper
                  onSwiper={setThumbsSwiper}
                  spaceBetween={10}
                  slidesPerView={3}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[FreeMode, Navigation, Thumbs]}
                  className="mySwiper2 w-full h-100"
                >
                  {

                    Images.map((image, index) => (
                      <SwiperSlide key={index}>
                        <div className="flex flex-row aspect-square w-4/12 md:w-full md:h-16 border border-gray-400 rounded m-1 overflow-hidden ">
                          {
                            loading ?
                              <Skeleton width={100} height={100} className="aspect-square z-10 " />

                              :
                              <Image
                                src={main}
                                objectFit="cover"
                                width={100}
                                height={100}
                                className="h-15 w-15 aspect-square object-contain object-center group-hover:opacity-75"
                                alt={`${image.name}`}
                              />
                          }
                        </div>
                      </SwiperSlide>
                    ))
                  }
                </Swiper>
              </div>
            </div>

          </div>
        ) : (
          <>
            {loading ? (
              <Skeleton height={300} width="100%" />
            ) : (
              <Swiper
                pagination={true}
                style={{
                  '--swiper-navigation-color': '#fff',
                  '--swiper-pagination-color': '#fff',
                }}
                lazy="true"
                pagination={{
                  clickable: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
              >
                {Images.map((image, index) => (
                  <SwiperSlide key={index} style={{ alignContent: 'center' }}>
                    <div className="flex flex-row w-12/12 justify-center md:w-full bg-black ">
                      <Image
                        src={main}
                        objectFit="cover"
                        width={100}
                        height={100}
                        className="object-contain object-center group-hover:opacity-75"
                        alt={`${image.name}`}
                      />
                      <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProductGalleries;

