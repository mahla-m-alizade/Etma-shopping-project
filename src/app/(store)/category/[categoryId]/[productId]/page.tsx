import Breadcrumb from '@/components/common/Breadcrumb';
import ProductTabs from '@/components/single-product/productTabs';
import { ShieldCheckIcon, TruckIcon } from '@heroicons/react/outline';
import Image from 'next/image';

export default function Store() {
  return (
    <div className="w-11/12 lg:w-11/17 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="w-12/12 lg:w-3/12">
        <Breadcrumb />
      </div>
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-2/12 flex justify-center">
          <div className="aspect-square w-9/12 lg:w-full lg:h-72 rounded-lg">
            <Image
              src="/images/product-image.jpg"
              width={100}
              height={100}
              className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
              alt=""
            />
          </div>
        </div>
        <div className="w-12/12 lg:w-8/12">
          <div className="gap-4 text-base">
            <h1 className="text-xl lg:text-2xl text-gray-800 text-center lg:text-right">
              پوشاک
            </h1>
            <p className="text-gray-600 text-center lg:text-right mt-1 text-sm">
              کد: 123
            </p>
          </div>
          <div className="flex gap-2">
            <p className="text-center lg:text-right text-gray-600">وضعیت:</p>
            <p className="text-green-600 text-center lg:text-right">موجود</p>
          </div>
          <div className="flex items-center py-5 border-y-2 border-gray-100 my-5 gap-10">
            <div className="flex gap-2">
              <span className="mr-3 text-gray-600">رنگ</span>
              <button className="border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none"></button>
              <button className="border-2 border-gray-300 ml-1 bg-gray-700 rounded-full w-6 h-6 focus:outline-none"></button>
              <button className="border-2 border-gray-300 ml-1 bg-red-500 rounded-full w-6 h-6 focus:outline-none"></button>
            </div>
            <div className="flex ml-6 items-center gap-2">
              <span className="mr-3 text-gray-600">سایز</span>
              <div className="relative">
                <select className="rounded border appearance-none border-gray-400 py-1 focus:outline-none focus:border-red-500 text-xs pl-2 pr-8 text-gray-600">
                  <option className="py-1">SM</option>
                </select>
                <span className="absolute right-0 top-0 h-full w-10 text-center text-gray-600 pointer-events-none flex items-center justify-center">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 9l6 6 6-6"></path>
                  </svg>
                </span>
              </div>
            </div>
          </div>
          <div className="-mx-4 sm:-mx-8 px-4 sm:px-8 py-4 overflow-x-auto mt-8">
            <span className="font-bold text-gray-700 dark:text-gray-300">
              فروشندگان
            </span>
            <div className="inline-block min-w-full shadow rounded-lg overflow-hidden mt-4 content-center">
              <div className="h-20 border border-1 border-gray-300 flex text-gray-300 px-4 bg-gray-100">
                <div className="w-2/12 flex justify-center items-center">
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
                <div className="w-3/12 flex justify-center items-center gap-2 text-blue-400">
                  <div className="aspect-square w-7 lg:h-7 rounded-lg">
                    <TruckIcon />
                  </div>
                  <div>
                    <p className="text-sm mt-1">7 روز از تکمیل مدارک</p>
                  </div>
                </div>
                <div className="w-3/12 flex justify-center items-center gap-2 text-green-500">
                  <div className="aspect-square w-7 lg:h-7 rounded-lg">
                    <ShieldCheckIcon />
                  </div>
                  <div>
                    <p className="text-sm  mt-1">گارانتی 24 ماهه یوتکث</p>
                  </div>
                </div>
                <div className="w-3/12 flex justify-center items-center flex-col">
                  <div className="flex justify-end">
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
                <div className="w-2/12 flex justify-center items-center">
                  <button className="bg-red-500 text-white py-2 px-4 w-full text-sm font-bold rounded-lg">
                    افزودن به سبد
                  </button>
                </div>
              </div>
            </div>
          </div>
          <ProductTabs />
        </div>
        <div className="w-12/12 lg:w-2/12 flex justify-center">
          <div className="flex flex-col w-full bg-gray-100 rounded-lg border border-gray-300 text-gray-800 h-72 px-4 py-4 content-between justify-between">
            <p className="text-sm">فروشنده</p>
            <div className="flex justify-between gap-2">
              <div className="aspect-square w-9 lg:h-9 rounded-lg mt-2">
                <Image
                  src="/images/product-image.jpg"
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
              <div className="aspect-square w-5 lg:h-5 rounded-lg">
                <TruckIcon />
              </div>
              <div>
                <p className="text-xs mt-1">گارانتی 24 ماهه یوتکث</p>
              </div>
            </div>
            <div className="flex gap-2 border-b-2 border-gray-200 pb-2 mt-2 text-blue-400">
              <div className="aspect-square w-5 lg:h-5 rounded-lg">
                <ShieldCheckIcon />
              </div>
              <div>
                <p className="text-xs mt-1">7 روز پس از تکمیل مدارک</p>
              </div>
            </div>
            <div className="flex flex-col my-2">
              <div className="flex justify-end">
                <p className="text-xs rounded-lg text-gray-400 px-1 py-1 line-through">
                  8,030,000 تومان
                </p>
                <p className="text-xs bg-red-500 text-white rounded-lg px-1 py-1">
                  17%
                </p>
              </div>
              <div className="flex justify-end">
                <p className="text-base">8,030,000 تومان</p>
              </div>
            </div>
            <div className="w-full">
              <button className="bg-red-500 text-white py-2 px-4 w-full text-base font-bold rounded-lg">
                افزودن به سبد
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
