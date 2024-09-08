'use client';

import Category from "@/layout/common/category/Category";

export default function Store() {
  return (
    <div className="flex flex-col justify-center mx-4 lg:mx-44">
      <div className="w-full">
        <div className="flex items-baseline justify-between border-b border-gray-200 lg:pb-6 lg:pt-12 pt-8">
          <h1 className="text-lg lg:text-2xl font-bold tracking-tight text-cyan-800  mt-0">
            گروه
          </h1>
        </div>
        <div>
          <Category />
          <Category />
          <Category />
        </div>
      </div>
    </div>
  );
}
