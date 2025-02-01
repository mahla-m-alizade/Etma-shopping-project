'use client';

import { MdDelete, MdEdit } from 'react-icons/md';

export default function SupplyRangeTable({
  tableBody,
  tableHeader,
  handleEdit,
  handleDelete
}) {
  const truncateText = (text, maxLength = 15) => {
    if (!text) return '';
    return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
  };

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
                  provinceArrayName,
                  cityArrayName,
                  placeArrayName
                },
                index
              ) => (
                <tr key={id}>
                  {[
                    name,
                    provinceArrayName,
                    cityArrayName,
                    placeArrayName
                  ].map((text, i) => (
                    <td
                      key={i}
                      className="relative px-3 py-2 text-sm text-center text-gray-500"
                    >
                      <div className="inline-block relative group">
                        <span>{truncateText(text || 'همه')}</span>
                        {text?.length > 15 && (
                          <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gray-900 text-white text-xs rounded-md p-2 shadow-lg z-10 max-w-[400px] whitespace-normal break-words text-left">
                            {text}
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                  <td className="py-2 px-3 text-sm text-left">
                    <div className="flex justify-end gap-4">
                      <button
                        className="text-primary hover:text-indigo-900"
                        onClick={() => handleEdit(id)}
                      >
                        <MdEdit size={22} />
                      </button>
                      <button
                        className="text-primary hover:text-indigo-900"
                        onClick={() => handleDelete(id)}
                      >
                        <MdDelete size={22} />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
