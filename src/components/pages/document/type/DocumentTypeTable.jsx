'use client';

import TableLoader from '@/components/base/loaders/TableLoader';
import { textShortener } from '@/utils/utils';
import { MdDelete, MdEdit } from 'react-icons/md';

export default function DocumentTypeTable({
  tableBody,
  tableHeader,
  handleEdit,
  handleDelete,
  loading,
  setId,
  setEditOpen,
  setSelectedData
}) {
  if ((!loading && tableBody?.length === 0) || !tableBody) {
    return (
      <div className="flex flex-col justify-center p-10 h-full items-center gap-4">
        <div className="font-normal">
          <h3> موردی جهت نمایش یافت نشد </h3>
        </div>
        <button
          className="bg-primary text-white px-4 py-2 rounded-lg"
          onClick={() => {
            setId(null);
            setEditOpen(true);
            setSelectedData(null);
          }}
        >
          افزودن نوع سند
        </button>
      </div>
    );
  }

  return (
    <>
      {loading ? (
        <TableLoader tableHeader={tableHeader} />
      ) : (
        <div className="">
          <div className=""></div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {tableHeader.map((header) => (
                    <th
                      key={header.id}
                      className={`px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider ${header.align}`}
                    >
                      {header.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tableBody?.map((item, index) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-center">
                      {item.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      {textShortener(item.description, 50)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                      <div className="flex justify-center gap-4">
                        <button
                          onClick={() => handleEdit(item.id)}
                          className="text-primary"
                        >
                          <MdEdit size={22} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-primary"
                        >
                          <MdDelete size={22} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
