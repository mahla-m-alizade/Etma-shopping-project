'use client';
import ContainerLoader from "@/components/base/loaders/ContainerLoader";


export default function Container({ children, title, headerActions, loading }) {
  return (
    loading ? <ContainerLoader /> :
      <div className="text-black flex flex-col h-full">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-base sm:text-2xl">{title}</h1>
          <div className="flex gap-4 justify-between">
            {headerActions &&
              headerActions.map((action, index) => (
                <div key={index}>{action}</div>
              ))}
          </div>
        </div>
        <div className="bg-gray-100 shadow-lg rounded-lg border border-gray-200 p-6 mt-6 flex-1">
          {children}
        </div>
      </div>
  );
}
