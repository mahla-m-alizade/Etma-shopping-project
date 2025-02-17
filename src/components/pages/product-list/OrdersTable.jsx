// 'use client';

// import TextInput from '@/components/base/input/TextInput';
// import DeleteModal from '@/components/base/modal/DeleteModal';
// import EditModal from '@/components/base/modal/EditModal';
// import Pagination from '@/components/base/pagination/Pagination';
// import Image from 'next/image';
// import { useState } from 'react';
// import { MdDelete, MdEdit } from 'react-icons/md';


// export default function OrdersTable({ tableBody, tableHeader }) {

//     const [editOpen, setEditOpen] = useState(false);
//     const [deleteOpen, setDeleteOpen] = useState(false);


//     return (
//         <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
//             <div className="w-full overflow-x-auto">
//                 <table className="min-w-full divide-y divide-gray-300">
//                     <thead>
//                         <tr>
//                             {tableHeader?.map(({ name, align, id }) => (
//                                 <th
//                                     key={id}
//                                     className={`py-3.5 px-3 ${align} text-sm font-semibold text-gray-900`}
//                                 >
//                                     {name}
//                                 </th>
//                             ))}
//                         </tr>
//                     </thead>
//                     <tbody className="divide-y divide-gray-200 bg-white">
//                         {tableBody?.map(
//                             ({
//                                 mainPhoto,
//                                 memo,
//                                 name,
//                                 code,
//                                 price,
//                                 category,
//                                 id,
//                                 statusApprovalName,
//                                 dateTime,
//                                 statusSeller
//                             }, index) => (
//                                 <tr key={index}>
//                                     <td className="py-2 px-3 text-sm">
//                                         <div className="flex items-center gap-4">
//                                             <Image
//                                                 alt=""
//                                                 src={mainPhoto}
//                                                 className="h-11 w-11 rounded-full"
//                                                 width={50}
//                                                 height={50}
//                                             />
//                                         </div>
//                                     </td>
//                                     <td className="px-3 py-2 text-sm text-center text-gray-500">
//                                         <div className="text-right">
//                                             <div className="font-medium text-gray-900">{name}</div>
//                                             <div className="text-gray-500 text-sm">{id}</div>
//                                         </div>
//                                     </td>
//                                     <td className="px-3 py-2 text-sm text-center text-gray-500">
//                                         {dateTime}
//                                     </td>
//                                     <td className="px-3 py-2 text-sm text-center text-gray-500">
//                                         {statusSeller}
//                                     </td>
//                                     <td className="px-3 py-2 text-sm text-center text-gray-500">
//                                         {statusApprovalName}
//                                     </td>
//                                     <td className="px-3 py-2 text-sm text-center text-gray-500">
//                                         {price}
//                                     </td>
//                                     <td className="px-3 py-2 text-sm text-center text-gray-500">
//                                         {memo}
//                                     </td>
//                                     <td className="py-2 px-3 text-sm text-left">
//                                         <div className="flex justify-end gap-4">
//                                             <button
//                                                 onClick={() => setEditOpen(true)}
//                                                 className="text-primary hover:text-indigo-900"
//                                             >
//                                                 <MdEdit size={22} />
//                                             </button>
//                                             <button
//                                                 onClick={() => setDeleteOpen(true)}
//                                                 className="text-primary hover:text-indigo-900"
//                                             >
//                                                 <MdDelete size={22} />
//                                             </button>
//                                         </div>
//                                     </td>
//                                 </tr>
//                             )
//                         )}
//                     </tbody>
//                 </table>
//             </div>
//             <div className="w-full md:w-4/12 mx-auto mt-auto">
//                 <Pagination />
//             </div>
//             {
//                 <DeleteModal open={deleteOpen} setOpen={setDeleteOpen} />
//             }
//             {
//                 <EditModal open={editOpen} setOpen={setEditOpen} >
//                     <div className="flex flex-col w-full gap-4">
//                         <TextInput
//                             label="آیتم اول"
//                         />
//                         <TextInput
//                             label="آیتم دوم "
//                         />
//                         <TextInput
//                             label="آیتم سوم"
//                         />
//                         <TextInput
//                             label="آیتم چهارم"
//                         />
//                     </div>
//                 </EditModal>
//             }
//         </div>
//     );
// }
// ============================================================================================================================================

// 'use client';

// import React, { useState } from 'react';
// import TextInput from '@/components/base/input/TextInput';
// import DeleteModal from '@/components/base/modal/DeleteModal';
// import EditModal from '@/components/base/modal/EditModal';
// import PaginationComponent from '@/components/base/pagination/PaginationComponent';
// import { amountFormatter, textShortener } from '@/utils/utils';
// import Image from 'next/image';
// import { MdDelete, MdEdit } from 'react-icons/md';

// export default function OrdersTable({ tableBody, tableHeader }) {
//     const [editOpen, setEditOpen] = useState(false);
//     const [deleteOpen, setDeleteOpen] = useState(false);

//     return (
//         <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
//             <PaginationComponent data={tableBody} itemsPerPage={3}>
//                 {({ currentData }) => (
//                     <>
//                         <div className="w-full overflow-x-auto rounded-lg border border-gray-300 shadow-md">
//                             <table className="min-w-full table-fixed divide-y divide-gray-300">
//                                 <thead className="bg-gray-100">
//                                     <tr>
//                                         {tableHeader?.map(({ name, id }) => (
//                                             <th
//                                                 key={id}
//                                                 className={`py-3 px-4  text-xs md:text-sm font-semibold text-gray-700 uppercase border-gray-300`}
//                                             >
//                                                 {name}
//                                             </th>
//                                         ))}
//                                     </tr>
//                                 </thead>
//                                 <tbody className="divide-y divide-gray-200 bg-white">
//                                     {currentData.map(({
//                                         mainPhoto,
//                                         memo,
//                                         name,
//                                         code,
//                                         price,
//                                         category,
//                                         id,
//                                         statusApprovalName,
//                                         dateTime,
//                                         statusSeller
//                                     }, index) => (
//                                         <tr key={index} className="hover:bg-gray-50">
//                                             <td className="py-3 px-4 text-sm text-gray-600 text-center w-10">{index + 1}</td>
//                                             <td className="py-3 px-4 text-sm text-center w-20">
//                                                 <div className="flex justify-center">
//                                                     <Image
//                                                         alt=""
//                                                         src={mainPhoto}
//                                                         className="h-12 w-12 rounded-full border border-gray-300"
//                                                         width={50}
//                                                         height={50}
//                                                     />
//                                                 </div>
//                                             </td>
//                                             <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-40">
//                                                 <div className="font-medium text-gray-800">{name}</div>
//                                             </td>
//                                             <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-40">
//                                                 {dateTime}
//                                             </td>
//                                             <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-20">
//                                                 {statusSeller}
//                                             </td>
//                                             <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-20">
//                                                 {statusApprovalName}
//                                             </td>
//                                             <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-20">
//                                                 {amountFormatter(price)}
//                                             </td>
//                                             <td className="px-4 py-3 text-xs md:text-sm text-center text-gray-600 w-40">
//                                                 {textShortener(memo, 40)}
//                                             </td>
//                                             <td className="py-3 px-4 text-xs md:text-sm text-center w-20">
//                                                 <div className="flex justify-center gap-4">
//                                                     <button
//                                                         onClick={() => setEditOpen(true)}
//                                                         className="text-primary "
//                                                     >
//                                                         <MdEdit size={22} />
//                                                     </button>
//                                                     <button
//                                                         onClick={() => setDeleteOpen(true)}
//                                                         className="text-primary"
//                                                     >
//                                                         <MdDelete size={22} />
//                                                     </button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </>
//                 )}
//             </PaginationComponent>

//             <DeleteModal open={deleteOpen} setOpen={setDeleteOpen} />
//             <EditModal open={editOpen} setOpen={setEditOpen}>
//                 <div className="flex flex-col w-full gap-4">
//                     <TextInput label="آیتم اول" />
//                     <TextInput label="آیتم دوم" />
//                     <TextInput label="آیتم سوم" />
//                     <TextInput label="آیتم چهارم" />
//                 </div>
//             </EditModal>
//         </div>
//     );
// }
// ============================================================================================================================================




'use client';

import React, { useState } from 'react';
import TextInput from '@/components/base/input/TextInput';
import DeleteModal from '@/components/base/modal/DeleteModal';
import EditModal from '@/components/base/modal/EditModal';
import PaginationComponent from '@/components/base/pagination/PaginationComponent';
import { amountFormatter, textShortener } from '@/utils/utils';
import Image from 'next/image';
import { MdDelete, MdEdit } from 'react-icons/md';

export default function OrdersTable({ tableBody, tableHeader }) {
    const [editOpen, setEditOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [pageIndex, setPageIndex] = useState([])

    return (
        <div className="sm:mx-6 lg:mx-2 py-4 flex flex-col h-full">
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
                        {pageIndex?.map(({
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
                                <td className="py-3 px-4 text-xs md:text-sm text-center w-20">
                                    <div className="flex justify-center gap-4">
                                        <button
                                            onClick={() => setEditOpen(true)}
                                            className="text-primary "
                                        >
                                            <MdEdit size={22} />
                                        </button>
                                        <button
                                            onClick={() => setDeleteOpen(true)}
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

            <PaginationComponent data={tableBody} itemsPerPage={2} setPageIndex={setPageIndex} />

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
