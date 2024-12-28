// import Image from 'next/image';
// import React, { useRef, useState } from 'react';
// // Import Swiper React components
// import { Swiper, SwiperSlide } from 'swiper/react';
// // Import Swiper styles
// import 'swiper/css';
// import 'swiper/css/free-mode';
// import 'swiper/css/navigation';
// import 'swiper/css/thumbs';
// // import required modules
// import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
// //import styles 



// const ProductGalleries = ({ main }) => {

//   const [thumbsSwiper, setThumbsSwiper] = useState(null);

//   const Images = [
//     {
//       id: 1,
//       name: 'image-1',
//       src: `${main}`
//     },
//     {
//       id: 2,
//       name: 'image-2',
//       src: `${main}`
//     },
//     {
//       id: 3,
//       name: 'image-3',
//       src: `${main}`
//     }, {
//       id: 4,
//       name: 'image-4',
//       src: `${main}`
//     },
//   ]



//   return (
//     <div className="w-full md:w-4/12 flex flex-col  h-auto text-center">
//       <div className="aspect-square mb-6 w-6/12 md:w-9/12 text-center rounded-lg">
//         {
//           window.innerWidth > 650 ?
//             <div>
//               <Swiper
//                 spaceBetween={10}
//                 navigation={true}
//                 thumbs={{ swiper: thumbsSwiper }}
//                 modules={[FreeMode, Navigation, Thumbs]}
//                 className="mySwiper2"
//               >
//                 {
//                   Images.map((image) => (
//                     <div key={image.id} className="">
//                       <SwiperSlide>
//                         <Image src={main} width={100} height={100} className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg" />
//                       </SwiperSlide>
//                     </div>
//                   ))
//                 }
//                 {/* <SwiperSlide>
//           <Image src={main} width={100}  height={100}  className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"/>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Image src={main} width={100}  height={100}  className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"/>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Image ssrc={main} width={100}  height={100}  className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"/>
//         </SwiperSlide>
//         <SwiperSlide>
//           <Image src={main} width={100}  height={100}  className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"/>
//         </SwiperSlide> */}

//               </Swiper>
//               {/* botton slider */}
//               <div className="flex flex-row min-h-10 w-10/12 text-center mt-4">
//                 <div className="flex flex-row w-8/12 md:w-full md:h-30 ">
//                   <Swiper
//                     onSwiper={setThumbsSwiper}
//                     spaceBetween={10}
//                     slidesPerView={4}
//                     freeMode={true}
//                     watchSlidesProgress={true}
//                     modules={[FreeMode, Navigation, Thumbs]}
//                     className="mySwiper"
//                   >
//                     {/* {
//                       Images.map((image, index) => (
//                         <SwiperSlide>
//                           <div key={index} className="flex flex-row w-4/12 md:w-full md:h-16 border border-gray-400 rounded  m-1">
//                             <Image
//                               src={main}
//                               width={100}
//                               height={100}
//                               className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg "
//                               alt={`${image.name}`}
//                             />
//                           </div>
//                         </SwiperSlide>

//                       ))
//                     } */}
//                   </Swiper>
//                 </div>
//               </div>
//             </div>
//             // <Image
//             //   src={main}
//             //   width={100}
//             //   height={100}
//             //   className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
//             //   alt=""
//             // /> 
//             :
//             <h1>test</h1>



//         }
//       </div>
//       {/* <div className="flex flex-row min-h-10 w-10/12 text-center">
//         <div className="flex flex-row w-8/12 md:w-full md:h-30 ">
//           {
//             Images.map((image) => (
//               <div key={image.id} className="flex flex-row w-4/12 md:w-full md:h-16 border border-gray-400 rounded  m-1">
//                 <Image
//                   src={main}
//                   width={100}
//                   height={100}
//                   className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg "
//                   alt={`${image.name}`}
//                 />
//               </div>

//             ))
//           }
//         </div>
//       </div> */}
//     </div>
//   );
// };

// export default ProductGalleries;


// // -----------------------------------------------------------------------------------------------------------------------------------------


import Image from 'next/image';
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
// import required modules
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
//import styles 



const ProductGalleries = ({ main }) => {

  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  const Images = [
    {
      id: 1,
      name: 'image-1',
      src: `${main}`
    },
    {
      id: 2,
      name: 'image-2',
      src: `${main}`
    },
    {
      id: 3,
      name: 'image-3',
      src: `${main}`
    }, {
      id: 4,
      name: 'image-4',
      src: `${main}`
    },
  ]



  return (
    <div className="w-full md:w-4/12 flex flex-col  h-auto text-center">
      <div className="aspect-square mb-6 w-6/12 md:w-9/12 text-center rounded-lg">
        {
          window.innerWidth > 650 ?
            <div>
              <Swiper
                spaceBetween={10}
                // navigation={true}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[FreeMode, Navigation, Thumbs]}
                className="w-full max-h-80 mySwiper2"
              >
                {
                  Images.map((image, index) => (
                    <SwiperSlide key={index}>
                      <Image src={main} width={100} height={100} className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg" />
                    </SwiperSlide>
                  ))
                }

              </Swiper>
              {/* botton slider */}
              <div className="flex flex-row min-h-10 w-10/12 text-center mt-4">
                <div className="flex flex-row w-8/12 md:w-full md:h-30 ">
                  <Swiper
                    onSwiper={setThumbsSwiper}
                    spaceBetween={10}
                    slidesPerView={4}
                    freeMode={true}
                    watchSlidesProgress={true}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="mySwiper2 w-full h-80 "
                  >
                    {
                      Images.map((image, index) => (
                        <SwiperSlide>
                          <div key={index} className="flex flex-row w-4/12 md:w-full md:h-16 border border-gray-400 rounded  m-1">
                            <Image
                              src={main}
                              width={100}
                              height={100}
                              className="h-50 w-50  object-center group-hover:opacity-75 rounded-lg "
                              alt={`${image.name}`}
                            />
                          </div>
                        </SwiperSlide>

                      ))
                    }
                  </Swiper>
                </div>
              </div>
            </div>
            :
            <h1>test</h1>



        }
      </div>
    </div>
  );
};

export default ProductGalleries;




