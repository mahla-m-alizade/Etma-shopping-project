import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductSliderItem = ({ imageUrl, title, url, PriceMemu }) => {
  return (
    <Link href={url} className="rounded  w-full h-full">
      <div className="relative flex flex-col items-center  w-full h-5/6 bg-white">
        <div className="aspect-h-1 aspect-w-2 w-32 h-32  rounded-sm bg-gray-500 md:aspect-none  md:h-32">
          <Image
            src={imageUrl}
            alt={title}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center md:h-full md:w-full"
          />
        </div>
        <div className="ml-4 sm:ml-0 sm:mt-4 p-1 pt-2 flex flex-col justify-between">
          <div className="text-right">
            <h3 className="text-xs font-normal text-gray-600">
              {textShortener(title, 35)}
            </h3>
          </div>
          <div className="text-xs ml-6 lg:text-sm text-gray-800 flex justify-end mt-8">
            <h3 className="ml-1 text-xs  font-normal">
              {amountFormatter(PriceMemu)}{' '}
            </h3>
            <h5 className="text-xs font-normal size-1">تومان</h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
