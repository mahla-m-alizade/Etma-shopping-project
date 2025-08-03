import Link from 'next/link';

const NotFoundProduct = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-xl sm:text-4xl font-bold text-primary text-left">
        محصولی با این شناسه یافت نشد
      </h1>
      <Link href="/category" className="w-full">
        <button className="mt-8 px-6 py-2 sm:px-8 sm:py-4 bg-primary hover:bg-blue-500 text-white text-base font-bold rounded-md">
          همه محصولات
        </button>
      </Link>
    </div>
  );
};

export default NotFoundProduct;
