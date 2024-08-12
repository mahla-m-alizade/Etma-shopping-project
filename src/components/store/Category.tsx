import Image from 'next/image';
import Link from 'next/link';

const Category = () => {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-8 lg:max-w-7xl lg:px-8">
        <div className="flex w-full justify-between">
          <div>
            <h2 className="mb-5 text-black text-sm">دسته بندی نوع اول</h2>
          </div>
          <div>
            <div className="flex items-center gap-0">
              <button
                className="flex items-center gap-2 px-2 py-1 font-sans text-xs font-bold text-center text-gray-900 uppercase align-middle transition-all rounded-lg select-none hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                type="button"
              >
                بعدی
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  ></path>
                </svg>
              </button>
              <button
                disabled
                className="flex items-center gap-2 px-2 py-1 font-sans text-xs font-bold text-center text-gray-900 uppercase align-middle transition-all rounded-lg select-none hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                type="button"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                  ></path>
                </svg>
                قبلی
              </button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-x-1 gap-y-10 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 xl:gap-x-8">
          <Link href="/store/single-product" className="group">
            <div className="flex flex-col justify-center items-center aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7 lg:pb-4 relative">
              <Image
                src="/images/product-image.jpg"
                width={100}
                height={100}
                alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
                className="h-full w-full object-cover object-center group-hover:opacity-75"
              />
              <h3 className="absolute bottom-3 text-center text-xs font-bold text-gray-700 bg-white w-[90%] rounded-lg">
                لباس آستین کوتاه
              </h3>
            </div>
          </Link>
          <Link href="/store/single-product" className="group">
            <div className="flex flex-col justify-center items-center aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7 lg:pb-4 relative">
              <Image
                src="/images/product-image.jpg"
                width={100}
                height={100}
                alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
                className="h-full w-full object-cover object-center group-hover:opacity-75"
              />
              <h3 className="absolute bottom-3 text-center text-xs font-bold text-gray-700 bg-white w-[90%] rounded-lg">
                لباس آستین کوتاه
              </h3>
            </div>
          </Link>
          <Link href="/store/single-product" className="group">
            <div className="flex flex-col justify-center items-center aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-h-8 xl:aspect-w-7 lg:pb-4 relative">
              <Image
                src="/images/product-image.jpg"
                width={100}
                height={100}
                alt="Tall slender porcelain bottle with natural clay textured body and cork stopper."
                className="h-full w-full object-cover object-center group-hover:opacity-75"
              />
              <h3 className="absolute bottom-3 text-center text-xs font-bold text-gray-700 bg-white w-[90%] rounded-lg">
                لباس آستین کوتاه
              </h3>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Category;
