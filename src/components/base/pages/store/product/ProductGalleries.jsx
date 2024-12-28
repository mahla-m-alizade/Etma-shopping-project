'use client'

import Image from 'next/image';
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
// Import required modules
import { FreeMode, Navigation, Thumbs, Pagination } from 'swiper/modules';
import "@/app/(store)/category/[categoryId]/[productId]/"





const ProductGalleries = ({ main }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const Images = [
    { id: 1, name: 'image-1', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
  ];

  return (
    <div className="w-full md:w-4/12 flex flex-col h-auto text-center">
      <div className=" w-12/12 md:w-9/12 text-center ">
        {typeof window !== 'undefined' && window.innerWidth > 800 ? (
          <div>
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
                  {Images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <div className="flex flex-row aspect-square  w-4/12 md:w-full md:h-16 border border-gray-400 rounded m-1">
                        <Image
                          src={main}
                          // layout="fill"
                          objectFit="cover"
                          width={100}
                          height={100}
                          className="h-15 w-15 aspect-square object-contain object-center group-hover:opacity-75"
                          alt={`${image.name}`}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        ) : (
          <>
            <Swiper pagination={true} style={{
              '--swiper-navigation-color': '#fff',
              '--swiper-pagination-color': '#fff',
            }}
              lazy="true"
              pagination={{
                clickable: true,
              }}
              modules={[Pagination]} className="mySwiper">
              {Images.map((image, index) => (
                <SwiperSlide key={index}>
                  <div className="flex flex-row w-12/12 justify-center md:w-full bg-black aspect-square ">
                    <Image
                      src={main}
                      objectFit="cover"
                      width={50}
                      height={50}
                      className="object-contain object-center group-hover:opacity-75"
                      alt={`${image.name}`}
                    />
                    <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductGalleries;



// // -----------------------------------------------------------------------------------------------------------------------------------------

// import Image from 'next/image';
// import React, { useRef, useState } from 'react';
// // Import Swiper React components
// import { Swiper, SwiperSlide } from 'swiper/react';
// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/navigation';
// import 'swiper/css/thumbs';
// // Import required modules
// import { FreeMode, Navigation, Thumbs } from 'swiper/modules';

// const ProductGalleries = ({ main }) => {
//   const [thumbsSwiper, setThumbsSwiper] = useState(null);

//   const Images = [
//     { id: 1, name: 'image-1', src: `${main}` },
//     { id: 2, name: 'image-2', src: `${main}` },
//     { id: 3, name: 'image-3', src: `${main}` },
//     { id: 4, name: 'image-4', src: `${main}` },
//   ];

//   return (
//     <div className="w-full md:w-4/12 flex flex-col h-auto text-center">
//       <div className="w-6/12 md:w-9/12 mb-6 text-center rounded-lg">
//         {typeof window !== 'undefined' && window.innerWidth > 650 ? (
//           <div>
//             {/* Main Slider */}
//             <Swiper
//               spaceBetween={10}
//               thumbs={{ swiper: thumbsSwiper }}
//               modules={[FreeMode, Navigation, Thumbs]}
//               className="w-full max-h-80 mySwiper2"
//             >
//               {Images.map((image, index) => (
//                 <SwiperSlide key={index}>
//                   <div className="w-full aspect-square relative">
//                     <Image
//                       src={main}
//                       layout="fill"
//                       objectFit="cover"
//                       className="rounded-lg"
//                       alt={image.name}
//                     />
//                   </div>
//                 </SwiperSlide>
//               ))}
//             </Swiper>

//             {/* Thumbnail Slider */}
//             <div className="flex flex-row min-h-10 w-10/12 text-center mt-4">
//               <div className="flex flex-row w-8/12 md:w-full md:h-30">
//                 <Swiper
//                   onSwiper={setThumbsSwiper}
//                   spaceBetween={10}
//                   slidesPerView={3}
//                   freeMode={true}
//                   watchSlidesProgress={true}
//                   modules={[FreeMode, Navigation, Thumbs]}
//                   className="mySwiper2"
//                 >
//                   {Images.map((image, index) => (
//                     <SwiperSlide key={index}>
//                       <div className="w-16 h-16 relative border border-gray-400 rounded mx-1">
//                         <Image
//                           src={main}
//                           layout="fill"
//                           objectFit="cover"
//                           className="rounded-lg"
//                           alt={image.name}
//                         />
//                       </div>
//                     </SwiperSlide>
//                   ))}
//                 </Swiper>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <h1>test</h1>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ProductGalleries;

