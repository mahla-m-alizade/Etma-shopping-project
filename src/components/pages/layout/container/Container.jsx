'use client';

import { FaFilter } from 'react-icons/fa';

export default function Container({ children, title, headerActions, loading }) {
  return (
    <div className="text-black flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h1 className="font-bold text-base sm:text-2xl">{title}</h1>
        <div className="flex gap-4  justify-between">
          {headerActions &&
            headerActions?.map((action, index) => (
              <div key={index}>{action}</div>
            ))}
        </div>
      </div>
      <div className="bg-gray-50 shadow-lg rounded-xl  p-4 mt-6 flex flex-col gap-y-1  h-full">
        <div className="w-12/12 flex justify-end px-2 text-primary">
          <FaFilter size={14} />
        </div>
        {children}
      </div>
    </div>
  );
}
