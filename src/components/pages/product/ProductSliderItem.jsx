import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductSliderItem = ({ imageUrl, title, url, PriceMemu, categories }) => {
  return (
    <Link href={url} className="rounded w-full h-full border-r border-gray-200 px-4">
      <div className="relative flex flex-col items-center w-full h-5/6 bg-white">
        <div className="aspect-h-1 aspect-w-2 w-32 h-32 rounded-sm md:aspect-none md:h-32">
          <Image
            src={imageUrl}
            alt={title}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center md:h-full md:w-full"
          />
        </div>
        <div className="ml-4 sm:ml-0 sm:mt-4 p-1 pt-2 flex flex-col justify-between">
          <div className="text-right mb-2">
            {
              categories.map((categoryId) => {
                <span class="bg-red-100 text-red-800 text-sm font-medium me-2 px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">{categoryId}</span>
              })
            }
          </div>
          <div className="text-right">
            <h3 className="text-sm font-normal text-gray-600">
              {textShortener(title, 75)}
            </h3>
          </div>
          <div className="ml-6 lg:text-sm flex justify-end mt-auto text-gray-600">
            <h3 className="ml-1 font-medium text-base">
              {amountFormatter(PriceMemu)}{' '}
            </h3>
            <h5 className="size-1 font-medium text-base">تومان</h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
