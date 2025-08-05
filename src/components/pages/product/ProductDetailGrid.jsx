import { textFilterArray } from '@/utils/utils';
import Link from 'node_modules/next/link';
import { MdArrowBackIos, MdOutlineKeyboardArrowLeft } from 'react-icons/md';

const ProductDetailGrid = ({ noneEffectiveParameter }) => {
  const lessDetails = textFilterArray(noneEffectiveParameter, 10);

  return (
    <div className="container mx-auto p-4">
      <div className="w-full">
        <div className="break-words py-3">
          <div className="flex justify-between items-center ">
            <div className="flex  text-sm lg:text-base text-gray-900 ">
              <div className="relative "> ویژگی ها </div>
            </div>
            <div className=" sm:hidden flex  text-xs lg:text-base items-center cursor-pointer">
              <div className=" text-gray-800 text-xs "> مشاهده همه </div>
              <MdArrowBackIos className="w-3 h-3 text-gray-800 " />
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden hide-scrollbar">
        <ul className="flex gap-1 w-12/12 lg:w-auto lg:gap-2 mt-2 lg:grid grid-cols-3 lg:overflow-hidden">
          {lessDetails
            ?.slice(0, 5)
            ?.map(({ Title, SetDetail, SelectedValues }) => {
              const value = SetDetail
                ? SetDetail?.map(({ Name }) => Name)?.join('-')
                : SelectedValues;
              return (
                <li
                  className="flex flex-col lg:overflow-hidden  items-start justify-start bg-gray-100 p-4 rounded-md shadow-sm"
                  key={Title}
                >
                  <div className="flex flex-col gap-2 max-w-xs overflow-hidden">
                    <div className="overflow-clip">
                      <p className="text-xs  text-gray-500  leading-none lg:leading-6 break-words truncate">
                        {Title}
                      </p>
                      <p className="text-xs  mt-2 font-semibold text-gray-700 leading-none lg:leading-6 break-words truncate">
                        {value}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
        </ul>
      </div>
      <div
        className={`${noneEffectiveParameter?.length < 5 ? 'hidden' : 'hidden sm:flex xs:block justify-center items-center gap-4 mt-4 '}`}
      >
        <hr className="w-3/12" />
        <div className="relative flex items-center user-select-none text-button-2 rounded-md border border-gray-300">
          <div className="flex items-center justify-center relative grow p-2 my-2 ">
            <div className="flex flex-row items-center cursor-pointer">
              <div className="text-center text-xs font-semibold ">
                مشاهده همه ویژگی‌ها
              </div>
              <Link
                href="/"
                style={{
                  width: '24px',
                  height: '24px',
                  fill: 'currentcolor',
                  color: '#000',
                  hover: '#fff'
                }}
              >
                <MdOutlineKeyboardArrowLeft size={20} />
              </Link>
            </div>
          </div>
        </div>
        <hr className="w-3/12" />
      </div>
    </div>
  );
};

export default ProductDetailGrid;
