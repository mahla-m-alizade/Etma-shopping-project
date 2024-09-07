import Link from 'next/link';
import { useState } from 'react';

const SortFilterProduct = ({
  mainTitle = 'مرتب بر اساس',
  items = [],
  selectedItems = [],
  onClick,
}) => {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="mb-3">
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white text-gray-400 hover:text-gray-500"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="font-medium text-gray-900">{mainTitle}</span>
          <span className="flex items-center">
            {isOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M4 10a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 10z"
                  clip-rule="evenodd"
                />
              </svg>
            )}
          </span>
        </button>
      </h3>
      {isOpen && (
        <ul
          role="list"
          className="font-medium text-gray-900 gap-1 flex flex-col"
        >
          <li className="text-sm">
            <Link href="#">محبوترین</Link>
          </li>
          <li className="text-sm">
            <Link href="#">قیمت: کم به زیاد</Link>
          </li>
          <li className="text-sm">
            <Link href="#">قیمت: زیاد به کم</Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default SortFilterProduct;
