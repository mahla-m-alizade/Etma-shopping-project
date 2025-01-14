import { HiOutlineShieldCheck } from 'react-icons/hi';

import Image from 'next/image';
import { RiAlignItemLeftLine } from 'react-icons/ri';
import { amountFormatter } from '@/utils/utils';

const SingleCardSeller = ({ main, seller, title, loading }) => {
  console.log('seller====>', seller);

  return (
    <div className="justify-center flex mb-4">
      <div className="flex flex-col w-full bg-gray-100 rounded-lg border border-gray-300 text-gray-800 h-80 px-4 py-4 content-between justify-between sticky top-7">
        <p className="text-sm font-semibold md:font-bold mb-2">
          {title || 'فروشنده'}
        </p>
        <div className="flex justify-between gap-2">
          <div className="aspect-square w-9 md:h-9 rounded-lg mt-2">
            <Image
              src={main}
              width={100}
              height={100}
              className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
              alt=""
            />
          </div>
          <div className="flex flex-col w-11/12">
            <div>
              <p className="text-sm text-gray-400">بوتکث</p>
            </div>
            <div className="">
              <p className="text-sm">عملکرد</p>
              <p className="text-sm text-green-500">خوب</p>
            </div>
          </div>
        </div>
        <div className="flex gap-2 text-green-500 mt-2">
          <div className="aspect-square w-5 md:h-5 rounded-lg">
            <RiAlignItemLeftLine size={20} />
          </div>
          <div>
            <p className="text-xs mt-1">{seller?.ArrayParametrName}</p>
          </div>
        </div>
        <div className="flex gap-2 border-b-2 border-gray-200 pb-2 mt-2 text-primary">
          <div className="aspect-square w-5 md:h-5 rounded-lg">
            <HiOutlineShieldCheck size={20} />
          </div>
          <div>
            <p className="text-xs mt-1">
              {` تعداد موجودی در انبار:   ${seller?.Count}   `}
            </p>
          </div>
        </div>
        <div className="flex flex-col my-2">
          {/* <div className="flex justify-end">
            <p className="text-xs rounded-lg text-gray-400 px-1 py-1 line-through">
              8,030,000 تومان
            </p>
            <p className="text-xs bg-primary text-white rounded-lg px-1 py-1">
              17%
            </p>
          </div> */}
          <div className="flex justify-end">
            <p className="text-sm lg:text-base">{`${amountFormatter(seller?.Price)} تومان`}</p>
          </div>
        </div>
        <div className="w-full">
          <button className="bg-primary text-white py-2 px-4 w-full text-sm lg:text-base font-bold rounded-lg">
            افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleCardSeller;
