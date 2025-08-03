import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductSliderItem = ({ imageUrl, title, url, PriceMemu, index }) => {
  return (
    <Link
      href={url}
      className="  h-[220px]  w-[130px] lg:w-[162px] lg:h-[255px]   !z-0"
    >
      <div
        className={` ${index == 0 ? 'rounded-r-xl ' : ''} relative flex flex-col px-2 items-center w-full h-full bg-white !z-0`}
      >
        <div className="aspect-h-1 aspect-w-2 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-sm md:aspect-none !z-0">
          <Image
            src={imageUrl}
            alt={title}
            width={114}
            height={114}
            className={`h-full w-full object-cover object-center md:h-auto md:w-full !z-0`}
          />
        </div>
        <div className="w-full h-full p-1 pt-2 flex flex-col justify-between gap-y-2 text-right">
          <div className="text-right">
            <h3 className="text-xs font-normal text-gray-600 ">
              {textShortener(title, 27)}
            </h3>
          </div>
          <div className="flex h-full flex-wrap justify-end items-center  gap-x-1  text-gray-600 text-right">
            <h3 className=" font-medium text-sm ">
              {amountFormatter(PriceMemu).slice(0, 11)}
            </h3>
            <h3
              className={`font-medium text-sm ${amountFormatter(PriceMemu).slice(11, 20) ? 'h-auto' : 'h-0'} `}
            >
              {amountFormatter(PriceMemu).slice(11, 20)}
            </h3>

            <h5 className="text-xs">
              <Image
                alt="Logo"
                width={20}
                height={40}
                src="/images/toman.svg"
              />
            </h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
