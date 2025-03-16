// app/error.tsx
'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('خطای رخ داده:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-4xl font-bold text-primary text-left">
        خطای داخلی سرور - 500
      </h1>
      <p className="text-lg mt-4">
        مشکلی پیش آمده است، لطفاً دوباره تلاش کنید.
      </p>
      <button
        onClick={() => reset()}
        className="mt-6 px-4 py-2 bg-primary hover:bg-blue-500 text-white rounded-md"
      >
        تلاش مجدد
      </button>
    </div>
  );
}
