import { amountFormatter } from '@/utils/utils';
import Image from 'next/image';
import Link from 'next/link';

const ProductSliderItem = ({ imageUrl, title, url, PriceMemu }) => {
  return (
    <Link href={url} className="w-full h-full">
      <div className="relative text-center">
        <div className="h-44 w-44">
          <Image
            src={imageUrl}
            width={80}
            height={80}
            alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
            className="object-cover object-center group-hover:opacity-75 rounded-lg"
          />
        </div>
        <h2 className="text-justify text-xs font-medium text-gray-700 rounded-lg py-1 w-full">
          {title}
        </h2>
        <div>
          <div>
            <p className="text-center text-sm font-bold text-gray-700 rounded-lg py-1 w-full">
              {`${amountFormatter(PriceMemu)} تومان`}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductSliderItem;
