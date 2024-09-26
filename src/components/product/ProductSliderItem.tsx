import Image from 'next/image';
import Link from 'next/link';

const ProductSliderItem = ({ imageUrl, title, url }: any) => {
  return (
    <Link href={url} className="w-full h-full">
      <div className="relative text-center m-4 h-48 w-48">
        <Image
          src={imageUrl}
          width={80}
          height={80}
          alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
          className="object-cover object-center group-hover:opacity-75 rounded-lg"
        />
        <p className="text-justify text-xs font-medium text-gray-700 rounded-lg py-1 w-full">
          {title}
        </p>
        <div>
          {/* <div>
            <p className="text-center text-xs font-medium text-gray-700 rounded-lg py-1 w-full">
              {title}
            </p>
          </div>
          <div>
            <span>5%</span>
          </div> */}
          <div>
            <p className="text-center text-sm font-medium text-gray-700 rounded-lg py-1 w-full">
              3,000,000 تومان
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
