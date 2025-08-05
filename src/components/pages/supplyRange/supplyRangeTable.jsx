'use client';

import Pagination from '@/components/base/pagination/Pagination';
import Link from 'next/link';
import { lazy, useState } from 'react';
import { MdDelete, MdEdit } from 'react-icons/md';

const TableLoader = lazy(() => import('@/components/base/loaders/TableLoader'));

export default function SupplyRangeTable({
  tableBody,
  tableHeader,
  handleEdit,
  handleDelete,
  setId,
  setEditOpen,
  setSelectedData,
  loading
}) {
  const [pageIndex, setPageIndex] = useState(1);
  const itemsPerPage = 5;
  const startIndex = (pageIndex - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = tableBody?.slice(startIndex, endIndex);

  const truncateText = (text, maxLength = 40) => {
    if (!text) return '';
    return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
  };

  if (!loading && tableBody?.length === 0) {
    return (
      <div className="flex flex-col gap-y-8 justify-center h-full items-center">
        <div className="font-normal">
          <h3> موردی جهت نمایش یافت نشد </h3>
        </div>
        <div className="">
          <button
            key="add-address"
            className="bg-primary text-white px-3 py-2 shadow-lg"
            onClick={() => {
              setId(null);
              setEditOpen(true);
              setSelectedData(null);
            }}
          >
            افزودن محدوده عرضه
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col justify-between h-full  z-[9999]">
      {loading ? (
        <TableLoader tableHeader={tableHeader} />
      ) : (
        <div className="w-full">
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
            <tbody className="divide-y divide-gray-300">
              {currentItems?.map(
                (
                  {
                    id,
                    name,
                    provinceArrayName,
                    cityArrayName,
                    placeArrayName
                  },
                  index
                ) => (
                  <tr key={id}>
                    <td className="px-3 py-6 text-sm text-center text-gray-500">
                      <div className="text-right flex">
                        <div className="text-gray-500 text-sm">
                          {index + 1}{' '}
                        </div>
                      </div>
                    </td>
                    {[name, provinceArrayName, cityArrayName].map((text, i) => (
                      <td
                        key={i}
                        className="relative px-3 text-sm text-gray-500 text-right "
                      >
                        <div className="inline-block relative group">
                          <span>{truncateText(text || 'همه', 30)}</span>
                          {text?.length > 15 && (
                            <div className="absolute left-1/2 transform -translate-x-1/2 translate-y-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-900 text-white text-xs rounded-md p-2 shadow-lg z-10  w-96  whitespace-normal break-words text-right">
                              {text}
                            </div>
                          )}
                        </div>
                      </td>
                    ))}
                    <td className="w-6/12 relative px-3 text-sm text-gray-500 text-right ">
                      <div className="inline-block relative group">
                        <span>{truncateText(placeArrayName || 'همه', 60)}</span>
                        {placeArrayName?.length > 15 && (
                          <div className="absolute left-1/2 transform -translate-x-1/2 translate-y-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-900 text-white text-xs rounded-md p-2 shadow-lg z-10  w-96  whitespace-normal break-words text-right">
                            {placeArrayName}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="py-2 px-3 text-sm text-left">
                      <div className="flex justify-end gap-4">
                        <Link
                          href="#"
                          className="text-primary hover:text-indigo-900"
                          onClick={() => handleEdit(id)}
                        >
                          <MdEdit size={22} />
                        </Link>
                        <Link
                          href="#"
                          className="text-primary hover:text-indigo-900"
                          onClick={() => handleDelete(id)}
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
        <div className="w-full md:w-4/12 mx-auto mt-4 ">
          <Pagination
            totalPages={Math.ceil(tableBody?.length / itemsPerPage)}
            setPageIndex={setPageIndex}
          />
        </div>
      )}
    </div>
  );
}
