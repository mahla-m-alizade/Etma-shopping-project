'use client';
import React, { useMemo, useState } from 'react';
import { MdDelete, MdEditSquare } from 'react-icons/md';
import useTable from './use-table';
import TableFooter from './table-footer';
import Link from 'next/link';

export default function ProductTable() {
  const [page, setPage] = useState(1);
  const tableHeader = [
    { id: 1, name: 'عکس' },
    { id: 2, name: 'کد' },
    { id: 3, name: 'عنوان' },
    { id: 4, name: 'موجودی' },
    { id: 5, name: 'قیمت' },
    { id: 6, name: 'دسته بندی' },
    { id: 7, name: 'تاریخ انتشار' },
    { id: 8, name: 'عملیات' }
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
        publicationDate: '1403/07/01'
      },
      {
        id: 2,
        title: 'محصول دو',
        code: 2,
        image: '/images/product/product-02.png',
        supply: 6,
        price: 650000,
        category: 3,
        publicationDate: '1403/06/01'
      },
      {
        id: 3,
        title: 'محصول سه',
        code: 3,
        image: '/images/product/product-03.png',
        supply: 5,
        price: 530000,
        category: 4,
        publicationDate: '1403/07/01'
      },
      {
        id: 4,
        title: 'محصول چهار',
        code: 4,
        image: '/images/product/product-04.png',
        supply: 6,
        price: 650000,
        category: 3,
        publicationDate: '1403/06/01'
      },
      {
        id: 5,
        title: 'محصول پنج',
        code: 5,
        image: '/images/product/product-01.png',
        supply: 5,
        price: 530000,
        category: 4,
        publicationDate: '1403/07/01'
      },
      {
        id: 6,
        title: 'محصول شش',
        code: 6,
        image: '/images/product/product-02.png',
        supply: 6,
        price: 650000,
        category: 3,
        publicationDate: '1403/06/01'
      }
    ];
  }, []);
  const { slice, range, setSlice } = useTable(tableBodyTest, page, 4);
  
  const handleDelete = (id: number) => {
    setSlice(slice.filter((item: any) => item.id !== id));
  };
  return (
    <div className=' max-xl:overflow-x-scroll flex flex-col justify-between h-[calc(100vh-170px)]'>
      <table className="w-full mt-4 min-w-[1280px]">
        <thead className="w-full">
          <tr>
            <th className="text-right bg-gray-100 p-2">
              <input type="checkbox" />
            </th>
            {tableHeader.map((item: any) => (
              <th key={item.id} className="text-right bg-gray-100 p-2">
                {item.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slice.map((item: any) => (
            <tr key={item.id} className="">
              <td>
                <input type="checkbox" />
              </td>
              <td className="p-4">
                <img src={item.image} className="w-16 h-16" />
              </td>
              <td>{item.code}</td>
              <td>{item.title}</td>
              <td>{item.supply}</td>
              <td>{item.price}</td>
              <td>{item.category}</td>
              <td>{item.publicationDate}</td>
              <td className="">
                <MdDelete
                  size={30}
                  className="inline-block text-red-600 cursor-pointer"
                  onClick={() => handleDelete(item.id)}
                />
               <Link href={`products/editproduct?id=${item.id}`}>
               <MdEditSquare
                  size={26}
                  className="inline-block text-blue-600 cursor-pointer"
                  
                />
               </Link>
              </td>
            </tr>
          ))}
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
