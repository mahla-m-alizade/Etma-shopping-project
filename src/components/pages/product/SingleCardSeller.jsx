

import { HiOutlineShieldCheck } from 'react-icons/hi';
import { amountFormatter } from '@/utils/utils';
import Image from 'next/image';
import { RiAlignItemLeftLine } from 'react-icons/ri';
import { RiShoppingBag3Line } from "react-icons/ri";
import { AiOutlineCheckCircle } from "react-icons/ai";
import { BiCartAdd } from 'react-icons/bi';
import { useState } from 'react';
import { CgSpinner } from "react-icons/cg";
import { RiDeleteBin6Line } from "react-icons/ri";
import { GoPlus } from "react-icons/go";
import { useBasket } from '@/context/basketContext';
// import { imageBestSeller } from "../../../../public/images/brand/images.jpg"



const SingleCardSeller = ({ main, seller, title, sellers }) => {


  // const {basket, updateBasket, handleClearBasket} = useBasket()

  // console.log(sellers);



  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [number, setNumber] = useState(null);

  const handleAddCard = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setNumber(1);
    }, 2000);
  };

  const handleDeleteCard = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setNumber(null);
    }, 2000);
  };



  return (


    <div className="justify-center flex mb-4 h-auto">
      <div className="flex flex-col w-full bg-gray-100 rounded-lg border border-gray-200 text-gray-800 h-[450px] px-4 py-8  content-between justify-between sticky top-7">
        <div className=" w- full flex justify-between">

          <p className="text-sm font-semibold md:font-bold mb-2">
            {title || 'فروشنده'}
          </p>
          {sellers ? (
            sellers?.length > 1 && (
              <p className='text-blue-400 text-base'>
                {` ${sellers?.length}  فروشنده دیگر`}
              </p>
            )
          ) : (
            <div className="bg-black"></div>
          )

          }
        </div>
        <div className="flex justify-start items-center gap-2">
          <div className="aspect-square w-9 h-9 rounded-lg ">
            <Image
              src={`/images/brand/images.jpg`} //when main add to backend chaing this url
              width={100}
              height={100}
              className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
              alt={`${title}`}
            />
          </div>
          <div className='flex items-center'>
            <p className="text-base font-normal text-gray-700"> اتما شاپ </p>
          </div>
        </div>
        <div className="flex flex-col w-12/12">
          <div className="w-full flex justify-start gap-2">
            <div className="w flex justify-between text-right gap-1 border-l border-gray-300 pl-2 ">
              <p className='text-green-600 text-xs'>
                98%
              </p>
              <p className='text-xs  text-gray-500  font-medium'>
                رضایت از کالا
              </p>
            </div>
            <div className="flex justify-between text-right gap-1 ">
              <p className="text-xs  text-gray-500  font-medium ">
                عملکرد
              </p>
              <p className='text-green-600 text-xs'>
                عالی
              </p>
            </div>
          </div>
        </div>

        <hr className='w-11/12 h-2 flex justify-center items-center mx-auto my-1 text-gray-800' />


        {/* ---------- Price number & cartIcon -------- */}

        <div className="flex flex-col w-auto justify-end gap-y-6">
          <div className="w-full flex justify-end items-center flex-col text-left ">
            <div className="flex justify-end w-full">
              <div className="flex items-center gap-1">
                <p className="text-sm md:text-base font-bold text-gray-700">
                  {`${amountFormatter(seller?.Price)} `}
                </p>
                <p className="text-xs md:text-[10px] font-bold text-gray-700">
                  تومان
                </p>
              </div>
            </div>
          </div>
          <div className="flex justify-center w-auto items-center text-center">
            <button
              className={`flex justify-center items-center gap-1 py-2 px-2 w-full rounded-lg text-center ${isLoading || isDeleting
                ? "bg-gray-300 text-gray-500"
                : "bg-primary text-white"
                } min-h-[48px] min-w-[120px]`}
              onClick={!number ? handleAddCard : undefined}
            >
              {(isLoading || isDeleting) && (
                <div className="w-full flex justify-center items-center">
                  <CgSpinner className="w-5 h-5 animate-spin" />
                </div>
              )}

              {!isLoading && !isDeleting && number === null && (
                <div className="flex justify-between items-center gap-1">
                  <p className="text-[12px] font-medium">افزودن به سبد</p>
                  <BiCartAdd className="text-2xl font-extrabold" />
                </div>
              )}

              {!isLoading && !isDeleting && number > 0 && (
                <div className="w-6/12 flex justify-between items-center px-2 mx-auto">
                  <div>
                    <GoPlus className="w-5 h-5" />
                  </div>
                  <div>{number}</div>
                  <div onClick={handleDeleteCard}>
                    <RiDeleteBin6Line className="w-5 h-5 cursor-pointer" />
                  </div>
                </div>
              )}
            </button>
          </div>
        </div>


        <div className="w-12/12 flex flex-col justify-start items-center gap-2">
          <div className="w-full flex justify-start items-center gap-1 text-primary">
            <div className="aspect-square w-6 h-6 rounded-lg">
              <RiShoppingBag3Line size={20} />
            </div>
            <div className='flex items-center'>
              <p className="text-xs text-primary flex justify-center items-center">{` ${seller?.Count} عدد باقی مانده در انبار `}</p>
            </div>
          </div>
          {/* <hr className='w-11/12 h-2 flex justify-center items-center mx-auto my-2 text-gray-800' /> */}
          <hr className="w-11/12 h-[1px] my-2 bg-gray-200 border-0 " />

          <div className="w-full flex justify-start items-center gap-1 text-green-600">
            <div className="aspect-square w-6 h-6 rounded-lg">
              <AiOutlineCheckCircle size={20} />
            </div>
            <div className='flex items-center'>
              <p className="text-xs">{seller?.ArrayParametrName}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SingleCardSeller;


// [
//   {
//     productID : 1,
//     businessID : 2 ,
//     count : 4
//   }
// ]