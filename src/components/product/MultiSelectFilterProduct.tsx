import { useState } from 'react';

const MultiSelectFilterProduct = ({
  mainTitle = 'رنگ',
  items = [],
  selectedItems = [],
  onClick,
}) => {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className={`border-t border-gray-200 ${isOpen && 'pb-4'}`}>
      <h3 className="flow-root mb-3">
        <button
          type="button"
          className="flex w-full items-center justify-between bg-white pt-3 hover:text-gray-500 text-gray-700"
          aria-controls="filter-section-mobile-0"
          aria-expanded="false"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="text-sm font-extrabold">{mainTitle}</span>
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
        <div className="pt-2" id="filter-section-mobile-0">
          <div onClick={(event) => onClick(event.target.value)}>
            <input
              type="text"
              id="first_name"
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm block w-full p-2.5"
              placeholder={`جستجو بر اساس ${mainTitle}`}
              required
            />
          </div>
          <div
            className={`space-y-1 mt-4 max-h-28 ${
              items.length > 3 && 'overflow-y-scroll'
            }`}
          >
            {items.map(({ title, key, id }) => (
              <div
                className="flex items-center"
                onClick={() => onClick(id)}
                key={key}
              >
                <input
                  id="filter-mobile-color-0"
                  name="color[]"
                  value="white"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  checked={selectedItems.includes(key)}
                />
                <label
                  htmlFor="filter-mobile-color-0"
                  className="mr-3 min-w-0 flex-1 text-gray-500 font-medium text-sm"
                >
                  {title}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiSelectFilterProduct;
