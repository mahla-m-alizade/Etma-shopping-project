'use client';

import TextInput from '@/components/base/input/TextInput';
import DeleteModal from '@/components/base/modal/DeleteModal';
import EditModal from '@/components/base/modal/EditModal';
import Pagination from '@/components/base/pagination/Pagination';
import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import { useState } from 'react';
import { MdDelete, MdEdit } from 'react-icons/md';


export default function FinalOrdersTable({ tableBody, tableHeader }) {

    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [pageIndex, setPageIndex] = useState(1);
    const itemsPerPage = 6;


    const startIndex = (pageIndex - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = tableBody?.slice(startIndex, endIndex);


    if (!tableBody || tableBody?.length === 0) {
        return (
            <div className="flex justify-center p-10 h-full items-center">
                <div className="font-normal">
                    <h3> موردی جهت نمایش یافت نشد </h3>
                </div>
            </div>
        );
    }


    return (
        <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
            <>
                <div className="w-full overflow-x-auto rounded-lg border border-gray-300 shadow-md">
                    <table className="min-w-full table-fixed divide-y divide-gray-300">
                        <thead className="bg-gray-100">
                            <tr>
                                {tableHeader?.map(({ name, id }) => (
                                    <th
                                        key={id}
                                        className={`py-3 px-4  text-xs md:text-sm font-semibold text-gray-700 uppercase border-gray-300`}
                                    >
                                        {name}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                            {currentItems?.map(({
                                mainPhoto,
                                memo,
                                name,
                                code,
                                price,
                                category,
                                id,
                                statusApprovalName,
                                dateTime,
                                statusSeller
                            }, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="py-3 px-4 text-sm text-gray-600 text-center w-10">{index + 1}</td>
                                    <td className="py-3 px-4 text-sm text-center w-20">
                                        <div className="flex justify-center">
                                            <Image
                                                alt=""
                                                src={mainPhoto}
                                                className="h-12 w-12 rounded-full border border-gray-300"
                                                width={50}
                                                height={50}
                                            />
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-40">
                                        <div className="font-medium text-gray-800">{name}</div>
                                    </td>
                                    <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-40">
                                        {dateTime}
                                    </td>
                                    <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-20">
                                        {statusSeller}
                                    </td>
                                    <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-20">
                                        {statusApprovalName}
                                    </td>
                                    <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-20">
                                        {amountFormatter(price)}
                                    </td>
                                    <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-40">
                                        {textShortener(memo, 40)}
                                    </td>
                                    <td className="py-3 px-4 text-xs md:text-sm text-center w-40">
                                        <div className="text-xs md:text-sm">
                                            <button
                                                className="px-4 py-2 bg-primary hover:bg-green-600 text-white rounded"
                                            >
                                                <p className='text-xs ' >
                                                    پرداخت سفارش
                                                </p>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </>
            {
                tableBody?.length > itemsPerPage &&
                <Pagination
                    totalPages={Math.ceil(tableBody?.length / itemsPerPage)}
                    setPageIndex={setPageIndex}
                />
            }


            <DeleteModal open={deleteOpen} setOpen={setDeleteOpen} />
            <EditModal open={editOpen} setOpen={setEditOpen}>
                <div className="flex flex-col w-full gap-4">
                    <TextInput label="آیتم اول" />
                    <TextInput label="آیتم دوم" />
                    <TextInput label="آیتم سوم" />
                    <TextInput label="آیتم چهارم" />
                </div>
            </EditModal>
        </div>
    );
}
