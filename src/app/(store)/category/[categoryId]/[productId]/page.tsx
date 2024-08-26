import Breadcrumb from '@/components/common/Breadcrumb';
import { ShieldCheckIcon, TruckIcon } from '@heroicons/react/outline';
import Image from 'next/image';

export default function Store() {
  return (
    <div className="w-11/12 lg:w-10/12 mx-auto flex flex-col justify-center mt-10 lg:mt-4 min-h-96">
      <div className="w-12/12 lg:w-3/12">
        <Breadcrumb />
      </div>
      <div className="flex w-full flex-col lg:flex-row gap-4 mt-4">
        <div className="w-12/12 lg:w-4/12 flex justify-center">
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
        <div className="w-12/12 lg:w-8/12 border-b-2 border-gray-200">
          <div className="mb-8 gap-4">
            <h1 className="text-xl lg:text-3xl text-cyan-800 text-center lg:text-right">
              پوشاک
            </h1>
            <p className="text-gray-800 mt-4 text-center lg:text-right">
              کد: 123
            </p>
          </div>
          <div className="flex gap-2">
            <p className="mt-4 text-center lg:text-right">وضعیت:</p>
            <p className="text-green-600 mt-4 text-center lg:text-right">
              موجود
            </p>
          </div>
          <div className="flex mt-6 items-center pb-5 border-b-2 border-gray-200 mb-5">
            <div className="flex">
              <span className="mr-3">Color</span>
              <button className="border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none"></button>
              <button className="border-2 border-gray-300 ml-1 bg-gray-700 rounded-full w-6 h-6 focus:outline-none"></button>
              <button className="border-2 border-gray-300 ml-1 bg-red-500 rounded-full w-6 h-6 focus:outline-none"></button>
            </div>
            <div className="flex ml-6 items-center">
              <span className="mr-3">Size</span>
              <div className="relative">
                <select className="rounded border appearance-none border-gray-400 py-2 focus:outline-none focus:border-red-500 text-base pl-3 pr-10">
                  <option>SM</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XL</option>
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
            <div className="inline-block min-w-full shadow rounded-lg overflow-hidden mt-4">
              <table className="min-w-full leading-normal">
                <thead>
                  <tr>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      QRT
                    </th>
                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-5 py-5 bg-white text-sm">
                      <div className="flex items-center">
                        <div className="ml-3">
                          <p className="text-gray-900 whitespace-no-wrap">
                            Alonzo Cox
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-5 bg-white text-sm">
                      <p className="text-gray-900 whitespace-no-wrap">Admin</p>
                    </td>
                    <td className="px-5 py-5 bg-white text-sm">
                      <span className="relative inline-block px-3 py-1 font-semibold text-red-900 leading-tight">
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-red-200 opacity-50 rounded-full"
                        ></span>
                        <span className="relative">Inactive</span>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className="px-5 py-5 bg-white border-t flex flex-col xs:flex-row items-center xs:justify-between          ">
                <span className="text-xs xs:text-sm text-gray-900">
                  Showing 1 to 4 of 50 Entries
                </span>
                <div className="inline-flex mt-2 xs:mt-0">
                  <button className="text-sm text-indigo-50 transition duration-150 hover:bg-indigo-500 bg-indigo-600 font-semibold py-2 px-4 rounded-l">
                    Prev
                  </button>
                  &nbsp; &nbsp;
                  <button className="text-sm text-indigo-50 transition duration-150 hover:bg-indigo-500 bg-indigo-600 font-semibold py-2 px-4 rounded-r">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="text-sm font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-700 mb-6">
            <ul className="flex flex-wrap -mb-px">
              <li className="me-2">
                <a
                  href="#"
                  className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                >
                  مشخصات
                </a>
              </li>
              <li className="me-2">
                <a
                  href="#"
                  className="inline-block p-4 text-blue-600 border-b-2 border-blue-600 rounded-t-lg active dark:text-blue-500 dark:border-blue-500"
                  aria-current="page"
                >
                  توضیحات
                </a>
              </li>
              <li className="me-2">
                <a
                  href="#"
                  className="inline-block p-4 border-b-2 border-transparent rounded-t-lg hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300"
                >
                  دیدگاه
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="font-bold text-gray-700 dark:text-gray-300">
              مشخصات
            </span>
            <div className="overflow-x-auto mt-4">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Product name
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Color
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      Apple MacBook Pro 17
                    </th>
                    <td className="px-6 py-4">Silver</td>
                    <td className="px-6 py-4">Laptop</td>
                    <td className="px-6 py-4">$2999</td>
                  </tr>
                  <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      Microsoft Surface Pro
                    </th>
                    <td className="px-6 py-4">White</td>
                    <td className="px-6 py-4">Laptop PC</td>
                    <td className="px-6 py-4">$1999</td>
                  </tr>
                  <tr className="bg-white dark:bg-gray-800">
                    <th
                      scope="row"
                      className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                    >
                      Magic Mouse 2
                    </th>
                    <td className="px-6 py-4">Black</td>
                    <td className="px-6 py-4">Accessories</td>
                    <td className="px-6 py-4">$99</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-8 w-3/12">
            <span className="font-bold text-gray-700 dark:text-gray-300">
              توضیحات
            </span>
            <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed
              ante justo. Integer euismod libero id mauris malesuada tincidunt.
              Vivamus commodo nulla ut lorem rhoncus aliquet. Duis dapibus augue
              vel ipsum pretium, et venenatis sem blandit. Quisque ut erat vitae
              nisi ultrices placerat non eget velit. Integer ornare mi sed ipsum
              lacinia, non sagittis mauris blandit. Morbi fermentum libero vel
              nisl suscipit, nec tincidunt mi consectetur.
            </p>
          </div>
        </div>
        <div className="w-12/12 lg:w-3/12 flex justify-center">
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
            <div className="flex gap-2">
              <div className="aspect-square w-7 lg:h-7 rounded-lg">
                <TruckIcon />
              </div>
              <div>
                <p className="text-xs mt-1">گارانتی 24 ماهه یوتکث</p>
              </div>
            </div>
            <div className="flex gap-2 border-b-2 border-gray-200 pb-2">
              <div className="aspect-square w-7 lg:h-7 rounded-lg">
                <ShieldCheckIcon />
              </div>
              <div>
                <p className="text-xs mt-1">ارسال از 7 روز پس از تکمیل مدارک</p>
              </div>
            </div>
            <div className="flex flex-col">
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
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
