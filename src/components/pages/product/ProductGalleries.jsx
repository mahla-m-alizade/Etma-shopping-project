


// 'use client';

// import Image from 'next/image';
// import React, { useState } from 'react';
// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/navigation';
// import 'swiper/css/thumbs';
// import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { MdMoreHoriz } from 'react-icons/md';
// import ModalGalleries from '@/components/base/modal/modalGalleries';
// import Link from 'node_modules/next/link';

// const ProductGalleries = ({ main }) => {


//   const [thumbsSwiper, setThumbsSwiper] = useState(null);
//   const [open, setOpen] = useState(false);

//   const Images = [
//     { id: 1, name: 'image-1', src: `${main}` },
//     { id: 2, name: 'image-2', src: `${main}` },
//     { id: 3, name: 'image-3', src: `${main}` },
//     { id: 4, name: 'image-4', src: `${main}` },
//     { id: 5, name: 'image-5', src: `${main}` },
//     { id: 6, name: 'image-6', src: `${main}` },
//     { id: 2, name: 'image-2', src: `${main}` },
//     { id: 3, name: 'image-3', src: `${main}` },
//     { id: 4, name: 'image-4', src: `${main}` },
//     { id: 5, name: 'image-5', src: `${main}` },
//     { id: 6, name: 'image-6', src: `${main}` },
//     { id: 2, name: 'image-2', src: `${main}` },
//     { id: 3, name: 'image-3', src: `${main}` },
//     { id: 4, name: 'image-4', src: `${main}` },
//     { id: 5, name: 'image-5', src: `${main}` },
//     { id: 6, name: 'image-6', src: `${main}` },
//     { id: 3, name: 'image-3', src: `${main}` },
//     { id: 4, name: 'image-4', src: `${main}` },
//     { id: 5, name: 'image-5', src: `${main}` },
//     { id: 6, name: 'image-6', src: `${main}` }
//   ];

//   const handlerGalleries = () => {
//     setOpen(true)
//   }

//   // Desktop version 
//   const desktopVersion = (
//     <div>
//       <Swiper
//         spaceBetween={10}
//         thumbs={{ swiper: thumbsSwiper }}
//         modules={[FreeMode, Navigation, Thumbs]}
//         className="mySwiper2"
//       >
//         {Images.map((image, index) => (
//           <SwiperSlide
//             key={index}
//             className="aspect-square  flex justify-center items-center pt-4"
//             onClick={handlerGalleries}
//           >
//             <Image
//               src={main}
//               width={100}
//               height={100}
//               objectFit="cover"
//               className="h-60 w-60  flex justify-center items-center object-contain object-center group-hover:opacity-75 rounded-lg  m-auto "
//               alt={image.name}
//             />
//           </SwiperSlide>
//         ))}
//       </Swiper>

//       {/* Bottom slider */}
//       <div className="flex flex-row gap-2 w-full items-center mt-4">
//         <div className="flex flex-row h-30 w-full">
//           <Swiper
//             onSwiper={setThumbsSwiper}
//             spaceBetween={10}
//             slidesPerView={2}
//             freeMode={true}
//             watchSlidesProgress={true}
//             modules={[FreeMode, Navigation, Thumbs]}
//             className={`mySwiper2 ${Images.length > 3 ? 'w-8/12' : 'w-full'}`}
//           >
//             {Images.map((image, index) => (
//               <SwiperSlide key={index}>
//                 <div className="flex justify-center items-center w-20 h-20 xl:w-24 xl:h-24 border border-gray-200 rounded overflow-hidden" onClick={handlerGalleries}>
//                   <Image
//                     src={image.src}
//                     objectFit="contain"
//                     width={100}
//                     height={100}
//                     className="aspect-square object-contain"
//                     alt={image.name}
//                   />
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>

//           {Images.length > 3 && Images[3] && (
//             <div className="flex justify-center items-center w-20 h-20 xl:w-24 xl:h-24 border border-gray-200 rounded text-white relative mr-2 " onClick={handlerGalleries} >
//               <Image
//                 src={Images[3].src}
//                 objectFit="contain"
//                 width={100}
//                 height={100}
//                 className="aspect-square object-contain filter blur-md"
//                 alt={Images[3].name || 'Gallery image'}
//               />
//               <span className="text-xl text-gray-600 font-semibold absolute">
//                 <MdMoreHoriz className="w-6 h-6 text-[var(--color-icon-high-emphasis)]" />
//               </span>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );

//   // Mobile & Tablet version
//   const mobileVersion = (
//     <Swiper
//       style={{
//         '--swiper-navigation-color': '#fff',
//         '--swiper-pagination-color': '#fff'
//       }}
//       lazy="true"
//       pagination={{ clickable: true }}
//       modules={[Pagination]}
//       className="mySwiper"
//     >
//       {
//         Images.map((image, index) => (
//           <SwiperSlide key={index} style={{ alignContent: 'center' }}>
//             <div
//               className="flex flex-row w-12/12 justify-center  bg-white"
//               onClick={handlerGalleries}>
//               <Image
//                 src={main}
//                 objectFit="cover"
//                 width={200}
//                 height={200}
//                 className=" w-[250px] h-[250px] object-contain object-center "
//                 alt={image.name}
//               />
//               <div className="swiper-lazy-preloader swiper-lazy-preloader-white "></div>
//             </div>
//           </SwiperSlide>
//         ))
//       }
//     </Swiper >
//   );

//   return (
//     <div className="w-full text-center">
//       {typeof window !== 'undefined' && window.innerWidth > 1027 ? desktopVersion : mobileVersion}
//       <ModalGalleries open={open} setOpen={setOpen} Images={Images} />
//     </div>
//   );
// };

// export default ProductGalleries;

// ===================================================================================================================================





'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { FreeMode, Navigation, Pagination, Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { MdMoreHoriz } from 'react-icons/md';
import ModalGalleries from '@/components/base/modal/modalGalleries';
import Link from 'node_modules/next/link';

const ProductGalleries = ({ main }) => {


  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [open, setOpen] = useState(false);

  const Images = [
    { id: 1, name: 'image-1', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
    { id: 5, name: 'image-5', src: `${main}` },
    { id: 6, name: 'image-6', src: `${main}` },
    { id: 2, name: 'image-2', src: `${main}` },
    { id: 3, name: 'image-3', src: `${main}` },
    { id: 4, name: 'image-4', src: `${main}` },
    { id: 5, name: 'image-5', src: `${main}` },
    { id: 6, name: 'image-6', src: `${main}` }
  ];

  const handlerGalleries = () => {
    setOpen(true)
  }

  // Desktop version 
  const desktopVersion = (
    <div>
      <div
      >
        <div
          key={Images[0].id}
          className="aspect-square  flex justify-center items-center pt-4"
          onClick={handlerGalleries}
        >
          <Image
            src={Images[0].src}
            width={100}
            height={100}
            objectFit="cover"
            className="h-60 w-60  flex justify-center items-center object-contain object-center group-hover:opacity-75 rounded-lg  m-auto "
            alt={Images[0].name}
          />
        </div>
      </div>

      {/* Bottom slider */}
      <div className="flex flex-row gap-2 w-full items-center mt-4">
        <div className="flex flex-row h-30 w-full">
          <div
            className='w-full flex gap-2'
          >
            <div>
              <div className="flex justify-center bg-black items-center w-20 h-20  border border-gray-200 rounded overflow-hidden" onClick={handlerGalleries}>
                <Image
                  src={Images[0].src}
                  objectFit="contain"
                  width={100}
                  height={100}
                  className="aspect-square object-contain"
                  alt={Images[0].name}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-center bg-red-600 items-center w-20 h-20  border border-gray-200 rounded overflow-hidden" onClick={handlerGalleries}>
                <Image
                  src={Images[1].src}
                  objectFit="contain"
                  width={100}
                  height={100}
                  className="aspect-square object-contain"
                  alt={Images[1].name}
                />
              </div>
            </div>
            {Images.length > 3 && Images[2] && (
              <div className="flex justify-center  items-center w-20 h-20 border border-gray-200 rounded text-white relative" onClick={handlerGalleries} >
                <Image
                  src={Images[3].src}
                  objectFit="contain"
                  width={100}
                  height={100}
                  className="aspect-square object-contain filter blur-md"
                  alt={Images[2].name || 'Gallery image'}
                />
                <span className="text-xl text-gray-600 font-semibold absolute">
                  <MdMoreHoriz className="w-6 h-6 text-[var(--color-icon-high-emphasis)]" />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  // Mobile & Tablet version
  const mobileVersion = (
    <Swiper
      style={{
        '--swiper-navigation-color': '#fff',
        '--swiper-pagination-color': '#fff'
      }}
      lazy="true"
      pagination={{ clickable: true }}
      modules={[Pagination]}
      className="mySwiper"
    >
      {
        Images.map((image, index) => (
          <SwiperSlide key={index} style={{ alignContent: 'center' }}>
            <div
              className="flex flex-row w-12/12 justify-center  bg-white"
              onClick={handlerGalleries}>
              <Image
                src={main}
                objectFit="cover"
                width={200}
                height={200}
                className=" w-[250px] h-[250px] object-contain object-center "
                alt={image.name}
              />
              <div className="swiper-lazy-preloader swiper-lazy-preloader-white "></div>
            </div>
          </SwiperSlide>
        ))
      }
    </Swiper >
  );

  return (
    <div className="w-full text-center">
      {typeof window !== 'undefined' && window.innerWidth > 1027 ? desktopVersion : mobileVersion}
      <ModalGalleries open={open} setOpen={setOpen} Images={Images} />
    </div>
  );
};

export default ProductGalleries;


