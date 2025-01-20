'use client';

import { MdDelete, MdEdit } from 'react-icons/md';

export default function SupplyRangeTable({
  tableBody,
  tableHeader,
  handleEdit,
  handleDelete
}) {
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
          <tbody className="divide-y divide-gray-200 bg-white">
            {tableBody?.map(
              (
                {
                  id,
                  name,
                  isDeleted,
                  countryArrayName,
                  provinceArrayName,
                  cityArrayName,
                  placeArrayName
                },
                index
              ) => (
                <tr key={id}>
                  <td className="px-3 py-2 text-sm text-center text-gray-500">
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
      {/* <div className="w-full md:w-4/12 mx-auto mt-auto">
        <Pagination />
      </div> */}
    </div>
  );
}
