'use client';

import Pagination from '@/components/common/pagination/Pagination';
import Image from 'next/image';
import { MdDelete, MdEdit } from 'react-icons/md';

const tableHeader = [
  { id: 1, name: 'تصویر', textAlign: 'text-right' },
  { id: 5, name: 'قیمت', textAlign: 'text-center' },
  { id: 4, name: 'موجودی', textAlign: 'text-center' },
  { id: 6, name: 'دسته بندی', textAlign: 'text-center' },
  { id: 7, name: 'تاریخ انتشار', textAlign: 'text-center' },
  { id: 8, name: 'عملیات', textAlign: 'pl-8 text-left' }
];

const tableBodyTest = [
  {
    image: '/images/product/product-01.png',
    id: 1,
    title: 'محصول یک',
    code: 1,
    supply: 5,
    price: 530000,
    category: 4,
    publicationDate: '1403/07/01',
    textAlign: 'center'
  },
  {
    image: '/images/product/product-01.png',
    id: 2,
    title: 'محصول یک',
    code: 1,
    supply: 5,
    price: 530000,
    category: 4,
    publicationDate: '1403/07/01',
    textAlign: 'center'
  }
];

export default function ProductTable2() {
  return (
    <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
      <div className="w-12/12 align-middle mb-auto overflow-x-auto ">
        <table className="min-w-full divide-y divide-gray-300">
          <thead>
            <tr>
              {tableHeader.map(({ name, textAlign }) => (
                <th
                  scope="col"
                  className={`py-3.5 pl-4 pr-3 ${textAlign} text-sm font-semibold text-gray-900 sm:pl-0`}
                  key={name}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {tableBodyTest.map(
              ({
                id,
                title,
                code,
                image,
                supply,
                price,
                category,
                publicationDate,
                textAlign
              }) => (
                <tr key={id}>
                  <td className="whitespace-nowrap py-2 pl-4 pr-3 text-sm sm:pl-0">
                    <div className="flex items-center gap-4">
                      <div className="h-11 w-11 flex-shrink-0">
                        <Image
                          alt=""
                          src={image}
                          className="h-11 w-11 rounded-full"
                          width={50}
                          height={50}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="font-medium text-gray-900">{title}</div>
                        <div className="mt-1 text-gray-500">{code}</div>
                      </div>
                    </div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-sm text-gray-500">
                    <div className="text-gray-900 text-center">{price}</div>
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-center text-sm text-gray-500">
                    {supply}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-center text-sm text-gray-500">
                    {category}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2 text-sm text-center text-gray-500">
                    {publicationDate}
                  </td>
                  <td className="relative whitespace-nowrap py-2 pl-3 pr-4 text-left text-sm font-medium sm:pr-0">
                    <div className="flex flex-row gap-4 justify-end">
                      <a
                        href="#"
                        className="text-primary hover:text-indigo-900 text-bold font-semibold"
                      >
                        <MdEdit size={22} />
                      </a>
                      <a
                        href="#"
                        className="text-primary hover:text-indigo-900"
                      >
                        <MdDelete size={22} />
                      </a>
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
      <div className="w-4/12 mx-auto">
        <Pagination />
      </div>
    </div>
  );
}
