'use client';
import {
  Button,
  Dialog,
  DialogBody,
  DialogFooter
} from '@material-tailwind/react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { MdDelete, MdEditSquare } from 'react-icons/md';
import TableFooter from './table-footer';
import useTable from './use-table';
import Image from 'next/image';

export default function ProductTable() {
  const [open, setOpen] = useState(false);
  const [id, setId] = useState(null);
  const handleOpen = (id) => {
    setOpen(!open);
    setId(id);
  };

  const [page, setPage] = useState(1);
  const tableHeader = [
    { id: 1, name: 'تصویر' },
    { id: 2, name: 'کد' },
    { id: 3, name: 'عنوان' },
    { id: 4, name: 'موجودی' },
    { id: 5, name: 'قیمت' },
    { id: 6, name: 'دسته بندی' },
    { id: 7, name: 'تاریخ انتشار' },
    { id: 8, name: 'عملیات' }
  ];

  const [tableBodyTest, setTableBodyTest] = useState(
    useMemo(
      () => [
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
      ],
      []
    )
  );

  const { slice, range } = useTable(tableBodyTest, page, 4);

  const handleDelete = (id) => {
    setTableBodyTest(tableBodyTest.filter((item) => item.id !== id));
    setOpen(!open);
  };

  return (
    <div className="max-xl:overflow-x-scroll flex flex-col justify-between h-[calc(100vh-170px)]">
      <table className="w-full mt-4 min-w-[1280px]">
        <thead className="w-full">
          <tr>
            <th className="text-right bg-gray-100 p-2">
              <input type="checkbox" value={false} />
            </th>
            {tableHeader.map(({ name, id }) => (
              <th key={id} className="text-right bg-gray-100 p-2">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slice.map(
            ({
              id,
              image,
              code,
              title,
              supply,
              price,
              category,
              publicationDate
            }) => (
              <tr key={id}>
                <td>
                  <input type="checkbox" value={false} />
                </td>
                <td className="p-4">
                  <Image src={image} className="w-16 h-16" alt={title} />
                </td>
                <td>{code}</td>
                <td>{title}</td>
                <td>{supply}</td>
                <td>{price}</td>
                <td>{category}</td>
                <td>{publicationDate}</td>
                <td className="">
                  <MdDelete
                    size={30}
                    className="inline-block text-primary cursor-pointer"
                    onClick={() => handleOpen(id)}
                  />
                  <Link href={`products/editproduct?id=${id}`}>
                    <MdEditSquare
                      size={26}
                      className="inline-block text-blue-600 cursor-pointer"
                    />
                  </Link>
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
      <Dialog
        open={open}
        handler={handleOpen}
        className="w-96 max-[500px]:w-10/12 text-black p-5 max-[500px]:p-1"
      >
        <DialogBody>آیا از حذف محصول اطمینان دارید؟</DialogBody>
        <DialogFooter>
          <Button
            variant="text"
            color="red"
            onClick={handleOpen}
            className="mr-1"
          >
            <span>خیر</span>
          </Button>
          <Button
            variant="gradient"
            color="green"
            onClick={() => handleDelete(id)}
          >
            <span className="text-green-700">مطمئنم</span>
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
