import Pagination from '@/components/product/Pagination';
import ProductItem from '@/components/product/ProductItem';

export default function Products() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <div className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-baseline justify-between border-b border-gray-200 lg:pb-6 lg:pt-12 pt-8">
          <h1 className="text-lg lg:text-4xl font-bold tracking-tight text-gray-900 mt-0">
            پوشاک
          </h1>
          <div className="flex items-center">
            <div className="relative inline-block text-left"></div>
            <button
              type="button"
              className="ml-4 p-2 text-gray-400 hover:text-gray-500 sm:ml-6 lg:hidden"
            >
              <span className="sr-only">Filters</span>
              <svg
                className="h-5 w-5"
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M2.628 1.601C5.028 1.206 7.49 1 10 1s4.973.206 7.372.601a.75.75 0 01.628.74v2.288a2.25 2.25 0 01-.659 1.59l-4.682 4.683a2.25 2.25 0 00-.659 1.59v3.037c0 .684-.31 1.33-.844 1.757l-1.937 1.55A.75.75 0 018 18.25v-5.757a2.25 2.25 0 00-.659-1.591L2.659 6.22A2.25 2.25 0 012 4.629V2.34a.75.75 0 01.628-.74z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
        <section aria-labelledby="products-heading" className="lg:pt-6 pt-1">
          <h2 id="products-heading" className="sr-only">
            Products
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
            <form className="hidden lg:block">
              <h3 className="sr-only">دسته بندی</h3>
              <ul
                role="list"
                className="space-y-4 border-b border-gray-200 pb-6 text-sm font-medium text-gray-900"
              >
                <li>
                  <a href="#">جدیدترین</a>
                </li>
                <li>
                  <a href="#">محبوترین</a>
                </li>
                <li>
                  <a href="#">قیمت: کم به زیاد</a>
                </li>
                <li>
                  <a href="#">قیمت: زیاد به کم</a>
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
            <div className="lg:col-span-3">
              <div className="bg-white">
                <div className="mx-auto max-w-2xl sm:px-6 sm:py-24 lg:py-0 lg:max-w-7xl lg:px-8">
                  <div className="mt-6 lg:mt-0 grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
                    <ProductItem />
                    <ProductItem />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Pagination />
      <div className="relative z-40 lg:hidden" role="dialog" aria-modal="true">
        <div
          className="fixed inset-0 bg-black bg-opacity-25"
          aria-hidden="true"
        ></div>
        <div className="fixed inset-0 z-40 flex">
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl">
            <form className="mt-4 border-t border-gray-200">
              <h3 className="sr-only">دسته بندی</h3>
              <ul role="list" className="px-2 py-3 font-medium text-gray-900">
                <li>
                  <a href="#">جدیدترین</a>
                </li>
                <li>
                  <a href="#">محبوترین</a>
                </li>
                <li>
                  <a href="#">قیمت: کم به زیاد</a>
                </li>
                <li>
                  <a href="#">قیمت: زیاد به کم</a>
                </li>
              </ul>
              <div className="border-t border-gray-200 px-4 py-6">
                <h3 className="-mx-2 -my-3 flow-root">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between bg-white px-2 py-3 text-gray-400 hover:text-gray-500"
                    aria-controls="filter-section-mobile-0"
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
                <div className="pt-6" id="filter-section-mobile-0">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <input
                        id="filter-mobile-color-0"
                        name="color[]"
                        value="white"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-color-0"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        سفید
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-color-1"
                        name="color[]"
                        value="beige"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-color-1"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        قرمز
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-200 px-4 py-6">
                <h3 className="-mx-2 -my-3 flow-root">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between bg-white px-2 py-3 text-gray-400 hover:text-gray-500"
                    aria-controls="filter-section-mobile-1"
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
                <div className="pt-6" id="filter-section-mobile-1">
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-category-0"
                        name="category[]"
                        value="new-arrivals"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-category-0"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        تازه
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-category-2"
                        name="category[]"
                        value="travel"
                        type="checkbox"
                        checked
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-category-2"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        سفر
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-category-3"
                        name="category[]"
                        value="organization"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-category-3"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        Organization
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-category-4"
                        name="category[]"
                        value="accessories"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-category-4"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        Accessories
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-200 px-4 py-6">
                <h3 className="-mx-2 -my-3 flow-root">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between bg-white px-2 py-3 text-gray-400 hover:text-gray-500"
                    aria-controls="filter-section-mobile-2"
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
                <div className="pt-6" id="filter-section-mobile-2">
                  <div className="space-y-6">
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-اندازه-0"
                        name="اندازه[]"
                        value="2l"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-اندازه-0"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        2L
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-اندازه-1"
                        name="اندازه[]"
                        value="6l"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-اندازه-1"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        6L
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-اندازه-2"
                        name="اندازه[]"
                        value="12l"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-اندازه-2"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        12L
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-اندازه-3"
                        name="اندازه[]"
                        value="18l"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-اندازه-3"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        18L
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-اندازه-4"
                        name="اندازه[]"
                        value="20l"
                        type="checkbox"
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-اندازه-4"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        20L
                      </label>
                    </div>
                    <div className="flex items-center">
                      <input
                        id="filter-mobile-اندازه-5"
                        name="اندازه[]"
                        value="40l"
                        type="checkbox"
                        checked
                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                      <label
                        htmlFor="filter-mobile-اندازه-5"
                        className="mr-3 min-w-0 flex-1 text-gray-500"
                      >
                        40L
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
