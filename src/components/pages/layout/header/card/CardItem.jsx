import { HiOutlineTrash, HiMinus } from 'react-icons/hi';
import Image from 'next/image';
import { useState } from 'react';
import { amountFormatter } from '@/utils/utils';

const NavbarCardItem = ({ src, itemTitle, priceItem }) => {
  const [count, setCount] = useState(1);
  return (
    <div className="w-full h-24 flex flex-row gap-x-2 my-2 ">
      <div className=" w-2/12 flex  items-center">
        <div className="w-full h-auto  aspect-square  overflow-hidden rounded-md bg-gray-200 md:aspect-1 group-hover:opacity-75 ">
          <Image
            src={src}
            alt="Front of men&#039;s Basic Tee in black."
            width={100}
            height={100}
            className="h-full w-full object-cover object-center md:h-full md:w-full"
          />
        </div>
      </div>
      <div className="flex flex-col gap-y-4 w-10/12 my-auto  items-center mx-2">
        <div className="flex  w-full text-right">
          <p className="max-h-4 pr-2 text-gray-800 text-sm "> {itemTitle} </p>
        </div>
        <div className=" w-full flex flex-row justify-between items-center">
          <div className="flex justify-center items-center w-4/12 sm:w-1/4  gap-1 px-2 py-1 rounded-lg border bg-primary text-white">
            <button
              className=" p-1 font-bold transition "
              onClick={() => setCount(count + 1)}
            >
              +
            </button>
            <span className=" mx-auto px-1 text-lg font-medium">{count}</span>
            <button
              className="p-1 cursor-pointer"
              onClick={() => setCount(count - 1)}
            >
              {count > 1 ? (
                <HiMinus className="text-white" />
              ) : (
                <HiOutlineTrash className="text-white mb-[4px]" />
              )}
            </button>
          </div>
          <div className="flex gap-1">
            <p className="max-h-4 text-gray-800">
              {amountFormatter(priceItem * count)}{' '}
            </p>
            <p className="font-light text-[10px]"> تومان </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarCardItem;
