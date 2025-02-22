'use client';

import BoxLoader from '@/components/base/loaders/BoxLoader';
import Pagination from '@/components/base/pagination/Pagination';
import { useState } from 'react';
import { MdDelete, MdEdit } from 'react-icons/md';

export default function AddressTable({
  tableBody,
  tableHeader,
  handleEdit,
  handleDelete,
  loading
}) {


  const [pageIndex, setPageIndex] = useState(1);
  const itemsPerPage = 6;
  const startIndex = (pageIndex - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = tableBody?.slice(startIndex, endIndex);



  return (
    <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">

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
                      <a
                        href="#"
                        className="text-primary hover:text-indigo-900"
                        onClick={() => handleEdit(id)}
                      >
                        <MdEdit size={22} />
                      </a>
                      <a
                        href="#"
                        className="text-primary hover:text-indigo-900"
                        onClick={() => handleDelete(id)}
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
      <div className="w-full md:w-4/12 mx-auto mt-auto">
        <Pagination
          totalPages={Math.ceil(tableBody?.length / itemsPerPage)}
          setPageIndex={setPageIndex}
        />
      </div>

    </div>
  );
}
