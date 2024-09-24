import Image from 'next/image';
import Link from 'next/link';

const ProductItem = ({ id, name, price, mainPhoto }) => {
  return (
    <Link href={`/category/product/${id}`}>
      <div className="group relative">
        <div className="aspect-h-1 aspect-w-2 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-52">
          <Image
            src={mainPhoto}
            alt="Front of men&#039;s Basic Tee in black."
            width={100}
            height={100}
            className="h-full w-full object-cover object-center lg:h-full lg:w-full"
          />
        </div>
        <div className="mt-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm text-gray-700">
              <span aria-hidden="true" className="absolute inset-0"></span>
              {name}
            </h3>
          </div>
          <p className="text-sm font-medium text-gray-900">{price}</p>
        </div>
      </div>
    </Link>
  );
};

export default ProductItem;
