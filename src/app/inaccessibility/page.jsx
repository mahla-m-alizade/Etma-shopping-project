'use client';
import Link from 'next/link';

export default function Inaccessibility() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-y-4">
      <h2 className="text-xl font-semibold"> شما به این صفحه دسترسی ندارید</h2>
      <div>
        <Link href="/">
          <button className="bg-primary text-white px-4 py-2 rounded-md shadow-lg hover:bg-blue-700 transition duration-200">
            بازگشت به فروشگاه
          </button>
        </Link>
      </div>
    </div>
  );
}
