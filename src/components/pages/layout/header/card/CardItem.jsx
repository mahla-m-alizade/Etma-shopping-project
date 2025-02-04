import { HiOutlineTrash } from 'react-icons/hi';

import Image from 'next/image';
import { useState } from 'react';

const NavbarCardItem = () => {
  const [count, setCount] = useState(1);
  return (
    <div className="w-full flex flex-row my-3 ">
      <div className="flex items-center">
        <div className="aspect-h-1 aspect-w-1 w-12 overflow-hidden rounded-md bg-gray-200 md:aspect-1 group-hover:opacity-75 md:h-auto">
          <Image
            src="/images/product-image.jpg"
            alt="Front of men&#039;s Basic Tee in black."
            width={100}
            height={100}
            className="h-full w-full object-cover object-center md:h-full md:w-full"
          />
        </div>
      </div>
      <div className="flex justify-between my-4 items-center">
        <p className="max-h-4 pr-2 text-gray-800 hidden">0000000000تیشرت</p>
        <div className="flex justify-between text-black text-lg rounded-lg border border-gray-400 items-center w-1/3 !min-w-11">
          <span
            className="mx-2 w-1/4 cursor-pointer"
            onClick={() => setCount(count + 1)}
          >
            +
          </span>
          <span className="mx-2 w-2/4">{count}</span>
          <span
            className="mx-2 cursor-pointer w-1/4"
            onClick={() => setCount(count - 1)}
          >
            {count > 1 ? '-' : <HiOutlineTrash className="text-primary" />}
          </span>
        </div>
        <p className="max-h-4 text-gray-800">قیمت :13000</p>
      </div>
    </div>
  );
};

export default NavbarCardItem;
