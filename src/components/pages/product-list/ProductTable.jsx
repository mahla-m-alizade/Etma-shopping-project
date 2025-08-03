'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { MdEdit, MdDelete } from 'react-icons/md';
import Pagination from '@/components/base/pagination/Pagination';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Badge from '@/components/base/Badge/Badge';
import TableLoader from '@/components/base/loaders/TableLoader';

export default function ProductTable({ tableBody, tableHeader, loading }) {
  const router = useRouter();
  const [pageIndex, setPageIndex] = useState(1);
  const itemsPerPage = 5;
  const startIndex = (pageIndex - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = tableBody?.slice(startIndex, endIndex);

  if ((!loading && tableBody?.length === 0) || !tableBody) {
    return (
      <div className="flex flex-col gap-y-8 justify-center h-full items-center">
        <div className="font-normal">
          <h3> موردی جهت نمایش یافت نشد </h3>
        </div>
        <div className="">
          <button
            key="add-product"
            className="bg-primary text-white px-3 py-2 shadow-lg"
            onClick={() => router.push('/dashboard/products/add-product')}
          >
            افزودن محصول
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
      {loading ? (
        <TableLoader tableHeader={tableHeader} />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-300">
            <thead>
              <tr>
                {tableHeader?.map(({ name, align, id }) => (
                  <th
                    key={id}
                    className={`py-3.5 px-3 ${align} text-sm font-semibold text-gray-900`}
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentItems?.map(
                (
                  {
                    mainPhoto,
                    memo,
                    name,
                    code,
                    price,
                    category,
                    id,
                    statusApprovalName,
                    dateTime,
                    statusSeller
                  },
                  index
                ) => (
                  <tr key={index}>
                    <td className="px-3 py-6 text-sm text-center text-gray-500">
                      <div className="text-right flex">
                        <div className="text-gray-500 text-sm">
                          {index + 1}{' '}
                        </div>
                      </div>
                    </td>
                    <td className="py-2 px-3 text-sm">
                      <div className="flex items-center gap-4">
                        <Image
                          alt=""
                          src={mainPhoto}
                          className="h-11 w-11 rounded-full"
                          width={50}
                          height={50}
                        />
                      </div>
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      <div className="text-right flex">
                        <div className="font-medium text-gray-900">{name}</div>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {dateTime}
                    </td>
                    <td className="px-2 py-2 text-sm text-center">
                      <Badge
                        title={statusSeller === 1 ? 'ثبت شد' : 'در حال بررسی'}
                        BadgeColor={
                          statusSeller === 1
                            ? 'bg-green-50 text-green-700  ring-green-800/30 text-xs py-2 px-2'
                            : 'bg-yellow-50 text-yellow-700  ring-yellow-900/30 text-[11px] py-1 px-0.9 2xl:px-1'
                        }
                      />
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      <Badge
                        title={statusApprovalName}
                        BadgeColor={
                          statusApprovalName === 'تائید شده'
                            ? 'bg-green-50 text-green-700 ring-1 ring-green-800/30 text-xs px-1 py-2'
                            : 'bg-yellow-50 text-yellow-700 ring-1 ring-yellow-600/20 text-[11px] px-2 py-2'
                        }
                      />
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {price}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {memo}
                    </td>
                    <td className="py-2 px-3 text-sm text-left">
                      <div className="flex justify-end gap-4">
                        <Link
                          href={`/dashboard/products/${id}`}
                          className="text-primary hover:text-indigo-900"
                        >
                          <MdEdit size={22} />
                        </Link>
                        <Link
                          href="#"
                          className="text-primary hover:text-indigo-900"
                        >
                          <MdDelete size={22} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
      {tableBody?.length > itemsPerPage && (
        <div className="w-full md:w-4/12 mx-auto mt-auto">
          <Pagination
            totalPages={Math.ceil(tableBody?.length / itemsPerPage)}
            setPageIndex={setPageIndex}
          />
        </div>
      )}
    </div>
  );
}
