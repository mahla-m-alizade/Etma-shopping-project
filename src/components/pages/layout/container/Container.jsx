'use client';

import { FaFilter } from 'react-icons/fa';

export default function Container({ children, title, headerActions, loading }) {
  return (
    <div className="text-black flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-base sm:text-2xl px-4 py-3">{title}</h1>
        <div className="flex gap-4  justify-between">
          {headerActions &&
            headerActions?.map((action, index) => (
              <div key={index}>{action}</div>
            ))}
        </div>
      </div>
      <div className="bg-gray-50 shadow-lg rounded-xl  p-6  mt-3 flex flex-col gap-y-1  h-full">
        {children}
      </div>
    </div>
  );
}
