import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

<<<<<<< HEAD
const ProductSliderItem = ({ imageUrl, title, url, PriceMemu }) => {
  return (
    <Link href={url} className="rounded w-full h-full px-4 !z-0">
      <div className="relative flex flex-col items-center w-full h-5/6 bg-white !z-0">
=======
const ProductSliderItem = ({ imageUrl, title, url, PriceMemu, index }) => {
  return (
    <Link href={url} className=" w-full h-full  max-w-[230px]  !z-0">
      <div
        className={`  ${index == 0 ? 'md:rounded-r-xl ' : ''} relative flex flex-col px-2 items-center w-full h-full bg-white !z-0`}
      >
>>>>>>> cc2f1a1 (first commit-first branch)
        <div className="aspect-h-1 aspect-w-2 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-sm md:aspect-none !z-0">
          <Image
            src={imageUrl}
            alt={title}
            width={100}
            height={100}
<<<<<<< HEAD
            className="h-full w-full object-cover object-center md:h-full md:w-full !z-0"
          />
        </div>
        <div className="m-4 ml-4 sm:ml-0 sm:mt-4 p-1 pt-2 flex flex-col gap-y-4 !-z-0">
=======
            className={`h-full w-full object-cover object-center md:h-auto md:w-full !z-0`}
          />
        </div>
        <div className="w-full p-1 pt-2 flex flex-col justify-between gap-y-2 text-right">
>>>>>>> cc2f1a1 (first commit-first branch)
          <div className="text-right">
            <h3 className="text-xs font-normal text-gray-600 ">
              {textShortener(title, 75)}
            </h3>
          </div>
<<<<<<< HEAD
          <div className="flex justify-end  text-gray-600">
            <h3 className="ml-1 font-medium text-sm">
              {amountFormatter(PriceMemu)}
            </h3>
            <h5 className="font-medium text-xs">تومان</h5>
=======
          <div className="flex justify-end items-center pt-2 gap-x-1  text-gray-600 text-right">
            <h3 className=" font-medium text-sm ">
              {amountFormatter(PriceMemu)}
            </h3>
            <h5 className="text-xs">تومان</h5>
>>>>>>> cc2f1a1 (first commit-first branch)
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
