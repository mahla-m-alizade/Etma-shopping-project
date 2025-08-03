'use client';

import Pagination from '@/components/base/pagination/Pagination';
import Image from 'next/image';
import { useState } from 'react';
import { MdDelete, MdEdit } from 'react-icons/md';
import Link from 'next/link';

export default function ProductTable({ tableBody }) {
  const [pageIndex, setPageIndex] = useState(1);
  const itemsPerPage = 6;

  const startIndex = (pageIndex - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = tableBody?.slice(startIndex, endIndex);

  if (!tableBody || tableBody?.length === 0) {
    return (
      <div className="flex justify-center h-full items-center">
        <div className="font-normal">
          <h3> موردی جهت نمایش یافت نشد </h3>
        </div>
      </div>
    );
  }

  const tableHeader = currentItems?.length
    ? Object.keys(currentItems[0])?.map((key) => ({
        name: key,
        key: key,
        textAlign:
          key === 'image' || key === 'actions' ? 'text-center' : 'text-left'
      }))
    : [];

  return (
    <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
      <div className="w-12/12 align-middle mb-auto overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-300">
          <thead>
            <tr>
              {tableHeader?.map(({ key, name, textAlign }) => (
                <th
                  key={key}
                  scope="col"
                  className={`py-3.5 pl-4 pr-3 ${textAlign} text-sm font-semibold text-gray-900 sm:pl-0`}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {currentItems?.map((row, rowIndex) => (
              <tr key={row.id || rowIndex}>
                {tableHeader.map(({ key, textAlign }) => {
                  const cellValue = row[key];

                  if (key === 'image') {
                    return (
                      <td
                        key={`${rowIndex}-${key}`}
                        className="whitespace-nowrap py-2 pl-4 pr-3 text-sm sm:pl-0"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-11 w-11 flex-shrink-0">
                            <Image
                              alt={row.title || 'Product image'}
                              src={cellValue}
                              className="h-11 w-11 rounded-full"
                              width={50}
                              height={50}
                            />
                          </div>
                        </div>
                      </td>
                    );
                  }

                  if (key === 'actions') {
                    return (
                      <td
                        key={`${rowIndex}-${key}`}
                        className="relative whitespace-nowrap py-2 pl-3 pr-4 text-left text-sm font-medium sm:pr-0"
                      >
                        <div className="flex flex-row gap-4 justify-end">
                          <Link
                            href="#"
                            className="text-primary hover:text-indigo-900 text-bold font-semibold"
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
                    );
                  }

                  return (
                    <td
                      key={`${rowIndex}-${key}`}
                      className={`whitespace-nowrap px-3 py-2 text-sm ${textAlign} text-gray-500`}
                    >
                      {cellValue}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {tableBody?.length > itemsPerPage && (
        <div className="w-4/12 mx-auto">
          <Pagination
            totalPages={Math.ceil(tableBody?.length / itemsPerPage)}
            setPageIndex={setPageIndex}
          />
        </div>
      )}
    </div>
  );
}
