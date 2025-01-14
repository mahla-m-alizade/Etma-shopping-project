'use client';

import Pagination from '@/components/base/pagination/Pagination';
import { MdDelete, MdEdit } from 'react-icons/md';

// {
//   "ID": 1,
//   "Datetime": "2024-11-30T14:05:33.68",
//   "AccountToken": "FC7501D5-23CC-4BC7-BB6B-93F3A00076D0",
//   "Name": "کل کشور",
//   "CountryArray": "[1]",
//   "CountryArrayName": "[\"ایران\"]",
//   "ProvinceArray": "[0]",
//   "ProvinceArrayName": "همه",
//   "CityArray": "[0]",
//   "CityArrayName": "همه",
//   "PlaceArray": "[0]",
//   "PlaceArrayName": "همه",
//   "IsDeleted": 0
// }

export default function SupplyRangeTable({ tableBody, tableHeader }) {
  return (
    <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
      <div className="w-full overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-300">
          <thead>
            <tr>
              {tableHeader?.map(({ name, align, id }, index) => (
                <th
                  key={index}
                  className={`py-3.5 px-3 ${align} text-sm font-semibold text-gray-900`}
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {tableBody?.map(
              (
                {
                  id,
                  dateTime,
                  name,
                  isDeleted,
                  countryArray,
                  countryArrayName,
                  provinceArray,
                  provinceArrayName,
                  cityArray,
                  cityArrayName,
                  placeArray,
                  placeArrayName,
                  accountToken
                },
                index
              ) => (
                <tr key={index}>
                  <td className="px-3 py-2 text-sm text-right text-gray-500">
                    {name}
                  </td>
                  <td className="px-3 py-2 text-sm text-center text-gray-500">
                    {countryArrayName}
                  </td>
                  <td className="px-3 py-2 text-sm text-center text-gray-500">
                    {provinceArrayName}
                  </td>
                  <td className="px-3 py-2 text-sm text-center text-gray-500">
                    {cityArrayName}
                  </td>
                  <td className="px-3 py-2 text-sm text-center text-gray-500">
                    {placeArrayName}
                  </td>
                  <td className="py-2 px-3 text-sm text-left">
                    <div className="flex justify-end gap-4">
                      <a
                        href="#"
                        className="text-primary hover:text-indigo-900"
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
      <div className="w-full md:w-4/12 mx-auto mt-auto">
        <Pagination />
      </div>
    </div>
  );
}
