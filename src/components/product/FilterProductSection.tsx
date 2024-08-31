import Link from 'next/link';

const FilterProductSection = () => {
  return (
    <form className="hidden lg:block">
      <h3 className="sr-only">دسته بندی</h3>
      <ul
        role="list"
        className="space-y-4 border-b border-gray-200 pb-6 text-sm font-medium text-gray-900"
      >
        <li>
          <Link href="#">sdf</Link>
        </li>
        <li>
          <Link href="#">محبوترین</Link>
        </li>
        <li>
          <Link href="#">قیمت: کم به زیاد</Link>
        </li>
        <li>
          <Link href="#">قیمت: زیاد به کم</Link>
        </li>
      </ul>
      <div className="border-b border-gray-200 py-6">
        <h3 className="-my-3 flow-root">
          <button
            type="button"
            className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500"
            aria-controls="filter-section-0"
            aria-expanded="false"
          >
            <span className="font-medium text-gray-900">رنگ</span>
            <span className="ml-6 flex items-center">
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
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
            </span>
          </button>
        </h3>
        <div className="pt-6" id="filter-section-0">
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                id="filter-color-0"
                name="color[]"
                value="white"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-color-0"
                className="mr-3 text-sm text-gray-600"
              >
                سفید
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-color-1"
                name="color[]"
                value="beige"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-color-1"
                className="mr-3 text-sm text-gray-600"
              >
                قرمز
              </label>
            </div>
          </div>
        </div>
      </div>
      <div className="border-b border-gray-200 py-6">
        <h3 className="-my-3 flow-root">
          <button
            type="button"
            className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500"
            aria-controls="filter-section-1"
            aria-expanded="false"
          >
            <span className="font-medium text-gray-900">Category</span>
            <span className="ml-6 flex items-center">
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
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
            </span>
          </button>
        </h3>
        <div className="pt-6" id="filter-section-1">
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                id="filter-category-0"
                name="category[]"
                value="new-arrivals"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-category-0"
                className="mr-3 text-sm text-gray-600"
              >
                تازه
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-category-1"
                name="category[]"
                value="sale"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-category-1"
                className="mr-3 text-sm text-gray-600"
              >
                Sale
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-category-2"
                name="category[]"
                value="travel"
                type="checkbox"
                checked
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-category-2"
                className="mr-3 text-sm text-gray-600"
              >
                سفر
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-category-3"
                name="category[]"
                value="organization"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-category-3"
                className="mr-3 text-sm text-gray-600"
              >
                Organization
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-category-4"
                name="category[]"
                value="accessories"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-category-4"
                className="mr-3 text-sm text-gray-600"
              >
                Accessories
              </label>
            </div>
          </div>
        </div>
      </div>
      <div className="border-b border-gray-200 py-6">
        <h3 className="-my-3 flow-root">
          <button
            type="button"
            className="flex w-full items-center justify-between bg-white py-3 text-sm text-gray-400 hover:text-gray-500"
            aria-controls="filter-section-2"
            aria-expanded="false"
          >
            <span className="font-medium text-gray-900">اندازه</span>
            <span className="ml-6 flex items-center">
              <svg
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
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
            </span>
          </button>
        </h3>
        <div className="pt-6" id="filter-section-2">
          <div className="space-y-4">
            <div className="flex items-center">
              <input
                id="filter-اندازه-0"
                name="اندازه[]"
                value="2l"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-اندازه-0"
                className="mr-3 text-sm text-gray-600"
              >
                2L
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-اندازه-1"
                name="اندازه[]"
                value="6l"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-اندازه-1"
                className="mr-3 text-sm text-gray-600"
              >
                6L
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-اندازه-2"
                name="اندازه[]"
                value="12l"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-اندازه-2"
                className="mr-3 text-sm text-gray-600"
              >
                12L
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-اندازه-3"
                name="اندازه[]"
                value="18l"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-اندازه-3"
                className="mr-3 text-sm text-gray-600"
              >
                18L
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-اندازه-4"
                name="اندازه[]"
                value="20l"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-اندازه-4"
                className="mr-3 text-sm text-gray-600"
              >
                20L
              </label>
            </div>
            <div className="flex items-center">
              <input
                id="filter-اندازه-5"
                name="اندازه[]"
                value="40l"
                type="checkbox"
                checked
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label
                htmlFor="filter-اندازه-5"
                className="mr-3 text-sm text-gray-600"
              >
                40L
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default FilterProductSection;
