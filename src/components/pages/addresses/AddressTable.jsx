'use client';

import TableLoader from '@/components/base/loaders/TableLoader';
import Pagination from '@/components/base/pagination/Pagination';
import TableFilter from '@/components/base/table/TableFilter';
import useTableFilter from '@/hooks/useTableFilter';
import Link from 'next/link';
import { useState } from 'react';
import { MdDelete, MdEdit } from 'react-icons/md';

export default function AddressTable({
  tableBody,
  tableHeader,
  handleEdit,
  handleDelete,
  loading,
  setId,
  setEditOpen,
  setSelectedData
}) {
  const [pageIndex, setPageIndex] = useState(1);
  const itemsPerPage = 5;
  const startIndex = (pageIndex - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = tableBody?.slice(startIndex, endIndex);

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
            افزودن آدرس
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
                    id,
                    dateTime,
                    accountToken,
                    title,
                    countryId,
                    countryName,
                    provinceId,
                    provinceName,
                    cityId,
                    cityName,
                    placeId,
                    placeName,
                    address,
                    additionalAddress,
                    zipCode,
                    isDeleted
                  },
                  index
                ) => (
                  <tr key={id}>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {index + 1}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {title}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {zipCode}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {countryName}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {provinceName}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {cityName}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">
                      {placeName}
                    </td>
                    <td className="px-3 py-2 text-sm text-center text-gray-500">{`${address} ${additionalAddress}`}</td>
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
