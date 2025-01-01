import Image from 'next/image';
import Link from 'next/link';

const ProductItem = ({ id, name, price, mainPhoto }) => {

  const shorterName = name.length > 20 ? name.substring(0, 20) + '...' : name;



  return (
    <Link href={`/category/product/${id}`}>
      <div className="group relative">
        <div className="aspect-h-1 aspect-w-2 w-full overflow-hidden rounded-sm bg-gray-200 md:aspect-none group-hover:opacity-75 md:h-52">
          <Image

            src={mainPhoto}
            alt="Front of men&#039;s Basic Tee in black."
            width={90}
            height={90}
            className="h-full w-full object-cover object-center md:h-full md:w-full"
          />
        </div>
        <div className="mt-4 flex flex-col justify-between">
          <div>
            <h3 className="text-xs lg:text-base text-gray-700">{shorterName} </h3>
          </div>
          <p className="text-sm lg:text-base font-medium text-gray-900">{`${price} تومان`}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
