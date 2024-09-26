import Image from 'next/image';
import { BiCartAdd } from 'react-icons/bi';
import { HiOutlineTruck } from 'react-icons/hi';
import { RiAlignItemLeftLine } from 'react-icons/ri';

const SellerItem = ({
  seller: {
    Count,
    price,
    arrayParametrId,
    arrayParametrName,
    periodSending,
    ArrayParametrID,
    ArrayParametrName
  }
}) => {
  return (
    <div className="h-20 border border-1 border-gray-300 flex text-gray-300 px-4 bg-gray-100 justify-between">
      <div className="w-2/12 flex justify-right items-center">
        <div className="aspect-square w-9 lg:h-9 rounded-lg mt-2 flex flex-row gap-4">
          <Image
            src="/images/product-image.jpg"
            width={100}
            height={100}
            className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
            alt=""
          />
        </div>
        <p className="text-sm text-gray-800">اتما شاپ</p>
      </div>
      <div className="w-auto flex justify-center items-center gap-2 text-blue-600">
        <div className="aspect-square w-7 lg:h-7 rounded-lg">
          <HiOutlineTruck size={28} />
        </div>
        <div>
          <p className="text-sm mt-1">{`${Count} روز از تکمیل مدارک`}</p>
        </div>
      </div>
      <div className="w-5/12 flex justify-start items-center gap-2 text-green-600">
        <div className="aspect-square w-7 lg:h-7 rounded-lg">
          <RiAlignItemLeftLine size={28} />
        </div>
        <div>
          <p className="text-sm  mt-1">{ArrayParametrName}</p>
        </div>
      </div>
      <div className="w-auto flex justify-center items-center flex-col">
        <div className="flex justify-start">
          <p className="text-xs rounded-lg text-gray-400 px-1 py-1 line-through">
            8,030,000 تومان
          </p>
          <p className="text-xs bg-red-500 text-white rounded-lg px-1 py-1">
            17%
          </p>
        </div>
        <div className="flex justify-end">
          <p className="text-sm text-gray-800">8,030,000 تومان</p>
        </div>
      </div>
      <div className="w-auto flex justify-center items-center text-center">
        <button className="bg-red-500 text-white py-2 px-2 w-full rounded-lg text-center">
          <BiCartAdd className="text-2xl font-extrabold" />
        </button>
      </div>
    </div>
  );
};

export default SellerItem;
