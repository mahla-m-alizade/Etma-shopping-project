'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { MdDelete, MdEditSquare } from 'react-icons/md';
import TableFooter from './table-footer';
import useTable from './use-table';

export default function ProductTable() {
  const [page, setPage] = useState(1);
  const tableHeader = [
    { id: 1, name: 'تصویر', textAlign: 'center' },
    { id: 2, name: 'کد', textAlign: 'right' },
    { id: 3, name: 'عنوان', textAlign: 'right' },
    { id: 4, name: 'موجودی', textAlign: 'center' },
    { id: 5, name: 'قیمت', textAlign: 'center' },
    { id: 6, name: 'دسته بندی', textAlign: 'center' },
    { id: 7, name: 'تاریخ انتشار', textAlign: 'center' },
    { id: 8, name: 'عملیات', textAlign: 'center' }
  ];
  let tableBodyTest = useMemo(() => {
    return [
      {
        id: 1,
        title: 'محصول یک',
        code: 1,
        image: '/images/product/product-01.png',
        supply: 5,
        price: 530000,
        category: 4,
        publicationDate: '1403/07/01',
        textAlign: 'center'
      },
      {
        id: 2,
        title: 'محصول دو',
        code: 2,
        image: '/images/product/product-02.png',
        supply: 6,
        price: 650000,
        category: 3,
        publicationDate: '1403/06/01',
        textAlign: 'center'
      },
      {
        id: 3,
        title: 'محصول سه',
        code: 3,
        image: '/images/product/product-03.png',
        supply: 5,
        price: 530000,
        category: 4,
        publicationDate: '1403/07/01',
        textAlign: 'center'
      },
      {
        id: 4,
        title: 'محصول چهار',
        code: 4,
        image: '/images/product/product-04.png',
        supply: 6,
        price: 650000,
        category: 3,
        publicationDate: '1403/06/01',
        textAlign: 'center'
      },
      {
        id: 5,
        title: 'محصول پنج',
        code: 5,
        image: '/images/product/product-01.png',
        supply: 5,
        price: 530000,
        category: 4,
        publicationDate: '1403/07/01',
        textAlign: 'center'
      },
      {
        id: 6,
        title: 'محصول شش',
        code: 6,
        image: '/images/product/product-02.png',
        supply: 6,
        price: 650000,
        category: 3,
        publicationDate: '1403/06/01',
        textAlign: 'center'
      }
    ];
  }, []);
  const { slice, range, setSlice } = useTable(tableBodyTest, page, 15);

  const handleDelete = (id) => {
    setSlice(slice.filter((item) => item.id !== id));
  };
  return (
    <div className=" max-xl:overflow-x-scroll flex flex-col justify-between h-[calc(100vh-170px)] mt-4">
      <table className="w-full min-w-[1280px]">
        <thead className="w-full rounded-t-lg">
          <tr className="rounded-t-lg">
            {tableHeader.map(({ name, id, textAlign }) => (
              <th
                key={id}
                className={`text-${textAlign} bg-gray-300 p-2 py-2 text-sm`}
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="border border-gray-200">
          {slice.map(
            ({
              id,
              image,
              code,
              title,
              supply,
              price,
              category,
              publicationData
            }) => (
              <tr
                key={id}
                className="text-center border border-gray-200 px-4 text-sm"
              >
                <td className="p-1 w-20 text-center">
                  <Image
                    src={image}
                    className="w-8 h-8"
                    width={50}
                    height={50}
                  />
                </td>
                <td className="text-right w-20">{code}</td>
                <td className="text-right">{title}</td>
                <td className="text-center w-28">{supply}</td>
                <td className="text-center w-32">{price}</td>
                <td className="text-center w-28">{category}</td>
                <td className="text-center w-28">{publicationData}</td>
                <td className="text-left w-20 pl-4">
                  <Link href={`products/editproduct?id=${id}`}>
                    <MdEditSquare
                      size={26}
                      className="inline-block text-gray-500 cursor-pointer"
                    />
                  </Link>
                  <MdDelete
                    size={30}
                    className="inline-block text-primary cursor-pointer"
                    onClick={() => handleDelete(id)}
                  />
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
      {range.length > 1 && (
        <TableFooter
          range={range}
          slice={slice}
          setPage={setPage}
          page={page}
        />
      )}
    </div>
  );
}
