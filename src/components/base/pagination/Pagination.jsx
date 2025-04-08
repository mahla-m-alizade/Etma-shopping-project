import React, { useEffect, useState } from 'react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';

export default function PaginationComponent({ totalPages, setPageIndex }) {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setPageIndex(currentPage);
  }, [currentPage, setPageIndex]);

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
      if (currentPage > 3) pages.push('...');
      if (currentPage > 2 && currentPage < totalPages - 1)
        pages.push(currentPage);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages - 1, totalPages);
    }
    return pages;
  };

  return (
    <div className="flex items-center justify-center space-x-2 mt-4">
      <button
        className={`px-2 py-2  border border-gray-400 text-gray-700  flex items-center rounded-2xl font-normal ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <IoIosArrowForward />
      </button>
      <div className="flex space-x-2">
        {renderPageNumbers()?.map((page, index) => (
          <button
            key={index}
            className={`px-3 py-1 rounded ${currentPage === page ? 'text-blue-600 font-bold text-lg' : 'text-gray-600'} ${page === '...' ? 'cursor-default' : ''}`}
            onClick={() => typeof page === 'number' && handlePageChange(page)}
            // disabled={page === '...'}
          >
            {page}
          </button>
        ))}
      </div>
      <button
        className={`px-2 py-2 border border-gray-400 text-gray-700 flex items-center rounded-2xl font-normal ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <IoIosArrowBack />
      </button>
    </div>
  );
}
