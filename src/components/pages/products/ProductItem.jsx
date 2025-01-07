

import Image from 'next/image';
import Link from 'next/link';

const ProductItem = ({ id, name, price, mainPhoto }) => {
  const shorterName = name?.length > 80 ? name.substring(0, 50) + '...' : name;


  return (
    <Link href={`/category/product/${id}`}>
      <div
        className={`group  border-b border-r border-gray-200 p-2 py-6 relative flex flex-row sm:flex-col items-center  hover:shadow-2xl `}
      >
        <div className='aspect-h-1 aspect-w-2 w-24 h-24 overflow-hidden rounded-sm bg-gray-200 md:aspect-none  md:h-32'>
          <Image
            src={mainPhoto}
            alt={shorterName}
            width={90}
            height={90}
            className="h-full w-full object-cover object-center md:h-full md:w-full"
          />
        </div>
        <div className="ml-4 sm:ml-0 sm:mt-4 m-2 pt-2 flex flex-col justify-between">
          <div>
            <h3 className="text-xs sm:text-xs text-gray-600">{shorterName}</h3>
          </div>
          <div className="text-xs ml-6 lg:text-sm text-gray-800 flex justify-end mt-8">
            <h3 className="ml-1 text-sm font-normal">{price}</h3>
            <h5 className="text-xs font-normal size-1">تومان</h5>
          </div>
        </div>
      </div>
    </Link>

  )
};

export default ProductItem;
