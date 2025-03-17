import Image from 'next/image';
import NotFoundImg from '../../public/images/NotFound/9169232.jpg';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <div className="w-full  flex justify-center items-center">
        <Image
          src={NotFoundImg}
          width={1000}
          height={1000}
          className="w-[300px] h-[300px] sm:w-[400px] sm:h-[400px]  object-cover "
          alt={`NotFound-img`}
        />
      </div>
      <h1 className="text-4xl font-bold"> صفحه مورد نظر یافت نشد</h1>
      <p className="text-lg mt-4">صفحه‌ای که به دنبال آن هستید وجود ندارد.</p>
      <Link href="/" className="mt-4">
        <button className="bg-primary px-4 py-2 text-white hover:bg-blue-700">
          صفحه اصلی
        </button>
      </Link>
    </div>
  );
}
