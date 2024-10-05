import { HiOutlineTrash } from 'react-icons/hi';

import Image from 'next/image';

const NavbarCardItem = () => {
  return (
    <div className="flex w-full align-center justify-between my-2">
      <div className="aspect-h-1 aspect-w-1 w-12 overflow-hidden rounded-md bg-gray-200 md:aspect-1 group-hover:opacity-75 md:h-auto">
        <Image
          src="/images/product-image.jpg"
          alt="Front of men&#039;s Basic Tee in black."
          width={100}
          height={100}
          className="h-full w-full object-cover object-center md:h-full md:w-full"
        />
      </div>
      <p className="max-h-4 mt-4 text-gray-800">تیشرت - قیمت :12000</p>
      <div className="w-[25px] h-[25px] mt-4 text-gray-800">
        <HiOutlineTrash size={25} />
      </div>
    </div>
  );
};

export default NavbarCardItem;
