// import { amountFormatter, textShortener } from '@/utils/utils';
// import Image from 'next/image';
// import Link from 'next/link';


// const ProductItem = ({ id, name, price, mainPhoto, discount }) => {

//   const [minPrice, maxPrice] = price.includes("تا") ? price.split("تا" || 'از') : [price, null];


//   return (
//     <Link href={`/category/product/${id}`} >
//       <div
//         className={`group sm:h-80  border-b border-r border-gray-200 p-2 py-6 relative flex flex-row sm:flex-col items-center  hover:shadow-2xl  justify-between`}
//       >
//         <div className={` w-full px-2 py-1 ${discount > "0" ? '' : 'p-4 m-2'}`}>
//           {discount > "0" && (
//             <div className="hidden sm:block  text-red-500  font- ">
//               <div className="flex  text-right gap-2">
//                 <h1 className='text-xs' > فروش ویژه </h1>
//               </div>
//             </div>
//           )}
//         </div>
//         <div className="aspect-h-1 aspect-w-2 w-24 h-24 overflow-hidden rounded-sm  md:aspect-none  md:h-32">
//           <Image
//             src={mainPhoto}
//             alt={name}
//             width={90}
//             height={90}
//             className="h-full w-full object-cover object-center md:h-full md:w-full"
//           />
//         </div>
//         <div className="ml-4 sm:ml-0 sm:mt-4 m-2 pt-2 flex flex-col">
//           <div className='text-right' >
//             <h3 className="text-xs sm:text-xs text-gray-600">
//               {textShortener(name, 55)}
//             </h3>
//           </div>

//           <div className="flex flex-col">
//             {
//               discount > "0" ? (
//                 <div className="flex justify-end text-xs ml-6 lg:text-sm  mt-8 text-red-600 font-bold">
//                   <h3 className="ml-1 text-sm font-normal">
//                     {amountFormatter(minPrice)}{' '}
//                   </h3>
//                   <h5 className="text-xs font-normal size-1">تومان</h5>
//                 </div>
//               ) : (
//                 <div className="text-xs ml-6 lg:text-sm text-gray-800 flex justify-end mt-8">
//                   <h3 className="ml-1 text-sm font-normal">
//                     {amountFormatter(price)}{' '}
//                   </h3>
//                   <h5 className="text-xs font-normal size-1">تومان</h5>
//                 </div>
//               )
//             }
//             {
//               discount > "0" ? (
//                 <div className="text-xs ml-6 lg:text-sm text-gray-400 flex justify-end mt-8">
//                   <h3 className="ml-1 text-xs font-light ">
//                     {amountFormatter(maxPrice)}{' '}
//                   </h3>
//                   <h5 className="text-xs font-normal size-1">تومان</h5>
//                 </div>
//               ) : (
//                 ''
//               )
//             }

//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default ProductItem;



// =======================================================================================================================



import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductItem = ({ id, name, price, mainPhoto, discount }) => {
  const [minPrice, maxPrice] = price.includes("تا" || "از") ? price.split("تا" || 'از') : [price, null];

  return (
    <Link href={`/category/product/${id}`}>
      <div className="group w-full sm:h-80 border-b border-r border-gray-200 p-2 relative flex flex-col items-center hover:shadow-2xl">
        {discount > "0" && (
          <div className="text-red-500 font-bold absolute top-2 right-2">
            <h1 className="text-xs">فروش ویژه</h1>
          </div>
        )}

        <div className="aspect-w-1 aspect-h-1 w-24 h-24 overflow-hidden rounded-sm md:w-32 md:h-32">
          <Image
            src={mainPhoto}
            alt={name}
            width={90}
            height={90}
            className="object-cover object-center w-full h-full"
          />
        </div>
        <div className="w-full flex flex-col justify-between ">
          <div className="mt-4 text-right w-full min-h-[40px] flex items-center">
            <h3 className="text-xs sm:text-sm sm:font-light text-gray-600 line-clamp-2">
              {textShortener(name, 55)}
            </h3>
          </div>

          <div className="sm:mt-10 w-full">
            {discount > "0" ? (
              <>
                <div className="flex justify-end text-red-600 font-bold">
                  <span className="ml-1 text-sm">{amountFormatter(minPrice)}</span>
                  <span className="text-xs">تومان</span>
                </div>
                <div className="flex justify-end text-gray-400 font-light mt-1">
                  <span className="ml-1 text-sm">{amountFormatter(maxPrice)}</span>
                  <span className="text-xs">تومان</span>
                </div>
              </>
            ) : (
              <div className="flex justify-end text-gray-800 font-normal">
                <span className="ml-1 text-sm">{amountFormatter(price)}</span>
                <span className="text-xs">تومان</span>
              </div>
            )}
          </div>



        </div>

      </div>
    </Link>
  );
};

export default ProductItem;
