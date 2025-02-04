import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductSliderItem = ({ imageUrl, title, url, PriceMemu }) => {
  return (
    <Link href={url} className="rounded w-full h-full  px-4">
      <div className="relative flex flex-col items-center w-full h-5/6 bg-white">
        <div className="aspect-h-1 aspect-w-2 w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-sm md:aspect-none">
          <Image
            src={imageUrl}
            alt={title}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center md:h-full md:w-full "
          />
        </div>
        <div className=" m-4 ml-4 sm:ml-0 sm:mt-4 p-1 pt-2 flex flex-col gap-y-4">
          {/* <div className="text-right mb-2">
            {
              categories.map((categoryId) => {
                <span className="bg-red-100 text-red-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">{categoryId}</span>
              })
            }
          </div> */}
          <div className="text-right">
            <h3 className="text-xs font-normal text-gray-600">
              {textShortener(title, 75)}
            </h3>
          </div>
          <div className="flex justify-end  text-gray-600">
            <h3 className="ml-1 font-medium text-sm">
              {amountFormatter(PriceMemu)}
            </h3>
            <h5 className="font-medium text-xs">تومان</h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
