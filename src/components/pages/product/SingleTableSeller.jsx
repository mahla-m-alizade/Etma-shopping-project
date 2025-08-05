import { amountFormatter } from '@/utils/utils';
import Image from 'next/image';
import { BiCartAdd } from 'react-icons/bi';
import { RiShoppingBag3Line } from 'react-icons/ri';
import { AiOutlineCheckCircle } from 'react-icons/ai';
import { useState } from 'react';
import { CgSpinner } from 'react-icons/cg';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { GoPlus } from 'react-icons/go';

const SingleTableSeller = ({ main, seller, index }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [number, setNumber] = useState(null);

  const handleAddCard = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setNumber(1);
    }, 2000);
  };

  const handleDeleteCard = () => {
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setNumber(null);
    }, 2000);
  };

  return (
    <div
      className={`h-24  flex text-gray-300 px-4 justify-between ${index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-50'}`}
    >
      <div className="w-3/12 flex justify-start items-center gap-4">
        <div className=" aspect-square w-9 h-9 rounded-lg  flex flex-row items-center gap-4">
          <Image
            src={`/images/brand/images.jpg`}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-full"
            alt="Seller.img"
          />
        </div>
        <div className="w-full flex flex-col text-right justify-start items-center gap-2">
          <div className="w-full flex justify-start text-right ">
            <p className=" text-base text-right font-medium text-gray-700">
              اتما شاپ
            </p>
          </div>
          <div className="w-full flex justify-start gap-2">
            <div className="flex justify-between text-right gap-1 border-l border-gray-300 pl-2 ">
              <p className="text-green-600 text-xs">99.5%</p>
              <p className="text-xs  text-gray-500  font-medium">
                رضایت از کالا
              </p>
            </div>
            <div className="flex justify-between text-right gap-1 ">
              <p className="text-xs  text-gray-500  font-medium ">عملکرد</p>
              <p className="text-green-600 text-xs">عالی</p>
            </div>
          </div>
        </div>
      </div>
      {/* ------ Avilable ------- */}
      <div className="w-5/12 flex flex-row justify-between items-center gap-2">
        <div className="w-auto flex justify-center items-center gap-1 text-primary">
          <div className="aspect-square w-6 h-6 rounded-lg">
            <RiShoppingBag3Line size={window.innerWidth < 1024 ? 16 : 24} />
          </div>
          <div className="flex  items-center">
            <p className="text-xs md:text-[10px] lg:text-xs  text-primary flex justify-center items-center">{`${seller?.Count}     عدد باقی مانده در انبار `}</p>
          </div>
        </div>
        <div className="w-auto flex justify-start items-center gap-1 text-green-600">
          <div className="aspect-square w-6 h-6 rounded-lg">
            <AiOutlineCheckCircle size={window.innerWidth < 1024 ? 16 : 20} />
          </div>
          <div className="flex items-center">
            <p className="text-xs md:text-[10px] lg:text-xs ">
              {seller?.ArrayParametrName}
            </p>
          </div>
        </div>
      </div>
      {/* ---------- Price number & cartIcon -------- */}
      <div className="flex w-auto justify-end gap-2">
        <div className="w-auto flex justify-center items-center flex-col">
          <div className="flex justify-end w-auto">
            <div className="flex items-center gap-1">
              <p className="text-sm md:text-base font-bold text-gray-700">
                {`${amountFormatter(seller?.Price)} `}
              </p>
              <p className="text-xs md:text-[10px] font-bold text-gray-700">
                تومان
              </p>
            </div>
          </div>
        </div>
        <div className="flex w-auto items-center text-center">
          <button
            className={`flex justify-between items-center gap-1 py-2 px-2 w-full rounded-lg text-center ${
              isLoading || isDeleting
                ? 'bg-gray-300 text-gray-500'
                : 'bg-primary text-white'
            } min-h-[48px] min-w-[120px]`}
            onClick={!number ? handleAddCard : undefined}
          >
            {(isLoading || isDeleting) && (
              <div className="w-full flex justify-center items-center">
                <CgSpinner className="w-5 h-5 animate-spin" />
              </div>
            )}

            {!isLoading && !isDeleting && number === null && (
              <div className="flex justify-between items-center gap-1">
                <p className="text-[12px] font-medium">افزودن به سبد</p>
                <BiCartAdd className="text-2xl font-extrabold" />
              </div>
            )}

            {!isLoading && !isDeleting && number > 0 && (
              <div className="w-full flex justify-between items-center px-2">
                <div>
                  <GoPlus className="w-5 h-5" />
                </div>
                <div>{number}</div>
                <div onClick={handleDeleteCard}>
                  <RiDeleteBin6Line className="w-5 h-5 cursor-pointer" />
                </div>
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleTableSeller;
