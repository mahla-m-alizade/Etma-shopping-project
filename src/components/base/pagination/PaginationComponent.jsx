// import { HiArrowLongRight, HiArrowLongLeft } from 'react-icons/hi2';

// export default function Pagination() {
//   return (
//     <nav className="flex items-center justify-between border-t border-gray-200 px-4 sm:px-0">
//       <div className="-mt-px flex w-0 flex-1">
//         <a
//           href="#"
//           className="inline-flex items-center border-t-2 border-transparent pr-1 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
//         >
//           <HiArrowLongRight
//             aria-hidden="true"
//             className="ml-3 h-5 w-5 text-gray-400"
//           />
//           قبلی
//         </a>
//       </div>
//       <div className="md:-mt-px md:flex">
//         <a
//           href="#"
//           className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
//         >
//           1
//         </a>
//         {/* Current: "border-indigo-500 text-indigo-600", Default: "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300" */}
//         <a
//           href="#"
//           aria-current="page"
//           className="inline-flex items-center border-t-2 border-indigo-500 px-4 pt-4 text-sm font-medium text-indigo-600"
//         >
//           2
//         </a>
//         <a
//           href="#"
//           className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
//         >
//           3
//         </a>
//         <span className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500">
//           ...
//         </span>
//         <a
//           href="#"
//           className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
//         >
//           8
//         </a>
//         <a
//           href="#"
//           className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
//         >
//           9
//         </a>
//       </div>
//       <div className="-mt-px flex w-0 flex-1 justify-end">
//         <a
//           href="#"
//           className="inline-flex items-center border-t-2 border-transparent pl-1 pt-4 text-sm font-medium text-gray-500 hover:border-gray-300 hover:text-gray-700"
//         >
//           بعدی
//           <HiArrowLongLeft
//             aria-hidden="true"
//             className="mr-3 h-5 w-5 text-gray-400"
//           />
//         </a>
//       </div>
//     </nav>
//   );
// }

// --------------------------------------------------------------------------------------------



// import React from 'react';
// import { usePagination } from '@/hooks/usePagination';

// const PaginationComponent = ({ data, itemsPerPage, children }) => {

//   const {
//     currentData,
//     currentPage,
//     maxPage,
//     next,
//     prev,
//     jump
//   } = usePagination(data, itemsPerPage);

//   const pages = [...Array(maxPage)?.keys()]?.map(n => n + 1);

//   return (
//     <div>

//       {children({ currentData: currentData() })}

//       <div className="flex justify-center mt-4">
//         <div className="flex items-center gap-2">
//           <button
//             onClick={prev}
//             disabled={currentPage === 1}
//             className="text-xs font-medium px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 disabled:opacity-50"
//           >
//             قبلی
//           </button>
//           {pages?.map((page) => (
//             <button
//               key={page}
//               onClick={() => jump(page)}
//               disabled={currentPage === page}
//               className={`px-4 py-2 rounded-3xl ${currentPage === page
//                 ? 'bg-blue-600 text-white'
//                 : ' text-gray-600 hover:bg-gray-300'
//                 }`}
//             >
//               {page}
//             </button>
//           ))}
//           <button
//             onClick={next}
//             disabled={currentPage === maxPage}
//             className="px-4 py-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 disabled:opacity-50"
//           >
//             بعدی
//           </button>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default PaginationComponent;
// ======================================================================================================================================

import React, { useEffect, useState } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";


export default function PaginationComponent({ data, itemsPerPage, setPageIndex }) {

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(data.length / itemsPerPage);

  useEffect(() => {

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPageIndex(data.slice(startIndex, endIndex));


  }, [currentPage, data, itemsPerPage, setPageIndex]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };


  const renderPageNumbers = () => {
    let pages = [];
    if (totalPages <= 4) {
      pages = Array.from({ length: totalPages }, (_, index) => index + 1);
    } else {
      pages = [1, 2];
      if (currentPage > 3) pages.push("...");
      if (currentPage > 2 && currentPage < totalPages - 1) pages.push(currentPage);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages - 1, totalPages);
    }
    return pages;
  };



  return (


    <div className="flex items-center justify-center space-x-2 mt-4">
      <button
        className={`px-3 py-1 border flex items-center  rounded-2xl font-normal ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <IoIosArrowForward />
      </button>
      <div className="flex space-x-2">
        {renderPageNumbers().map((page, index) => (
          <button
            key={index}
            className={`px-3 py-1   rounded ${currentPage === page ? 'text-blue-600 font-bold' : 'text-gray-600'} ${page === '...' ? 'cursor-default bg-black' : ''} `}
            onClick={() => typeof page === 'number' && handlePageChange(page)}
            disabled={page === '...'}
          >
            {page}
          </button>
        ))}
      </div>
      <button
        className={`px-3 py-1 border flex items-center rounded-2xl font-normal ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <IoIosArrowBack />
      </button>
    </div>
  );
}
