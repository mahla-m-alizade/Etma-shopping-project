import Image from 'next/image';
import Link from 'next/link';

const CategoryItems = ({ imageUrl, title, url }: any) => {
  return (
    <Link href={url} className="w-full h-full ma-4 p-3">
      <div className="relative text-center m-6 h-48 w-48">
        <Image
          src={imageUrl}
          width={100}
          height={100}
          alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
          className="object-cover object-center group-hover:opacity-75 rounded-lg"
        />
        <h3 className="text-center text-sm font-medium text-gray-700 rounded-lg py-1 w-full mt-2">
          {title}
        </h3>
        <div>
          <div>
            <p className="text-center text-sm font-medium text-gray-700 rounded-lg py-1 w-full">
              {title}
            </p>
          </div>
          <div>
            <span>5%</span>
          </div>
          <div>
            <p className="text-center text-sm font-medium text-gray-700 rounded-lg py-1 w-full">
              {title}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryItems;
