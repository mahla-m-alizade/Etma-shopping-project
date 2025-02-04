
import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductItem = ({ id, name, price, mainPhoto, discount }) => {

  const [minPrice, maxPrice] = price?.includes("تا" || "از") ? price?.split("تا" || 'از') : [price, null];


  return (
    <Link href={`/category/product/${id}`}>
      <div className="group w-full sm:h-80 border-b md:border-r border-gray-200 p-4 sm:p-2 relative flex flex-row sm:flex-col items-center hover:shadow-xl">
        {/* {discount > "0" && (
          <div className="text-red-500 font-bold absolute top-2 right-2">
            <h1 className="text-xs">فروش ویژه</h1>
          </div>
        )} */}

        <div className="aspect-w-1 aspect-h-1 w-28 h-28 overflow-hidden rounded-sm md:w-32 md:h-32">
          <Image
            src={mainPhoto}
            alt={name}
            width={90}
            height={90}
            className="object-cover object-center w-full h-full"
          />
        </div>
        <div className="w-full flex flex-col justify-between gap-y-4   md:mb-0">
          <div className="mt-4 text-right w-full min-h-[40px] flex items-center">
            <h3 className="text-xs sm:text-sm sm:font-light text-gray-600 line-clamp-2">
              {textShortener(name, 65)}
            </h3>
          </div>

          <div className="sm:mt-10 w-full">
            {discount > "0" ? (
              <>
                <div className="flex justify-end text-gray-800 font-normal">
                  <span className="ml-1 text-sm">{amountFormatter(minPrice)}</span>
                  <span className="text-xs">تومان</span>
                </div>
                <div className="flex justify-end text-gray-400 font-light mt-1">
                  <span className="ml-1 text-sm">تا {amountFormatter(maxPrice)}</span>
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
