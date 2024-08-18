import { TrashIcon } from '@heroicons/react/outline';
import Image from 'next/image';

const NavbarShoppingCardItem = () => {
  return (
    <div className="flex w-full align-center justify-between text-black">
      <div className="aspect-h-1 aspect-w-1 w-12 overflow-hidden rounded-md bg-gray-200 lg:aspect-1 group-hover:opacity-75 lg:h-14">
        <Image
          src="/images/product-image.jpg"
          alt="Front of men&#039;s Basic Tee in black."
          width={100}
          height={100}
          className="h-full w-full object-cover object-center lg:h-full lg:w-full"
        />
      </div>
      <p className="max-h-4 mt-4">تیشرت - قیمت :12000</p>
      <div className="w-[25px] h-[25px] mt-4">
        <TrashIcon />
      </div>
    </div>
  );
};

export default NavbarShoppingCardItem;
