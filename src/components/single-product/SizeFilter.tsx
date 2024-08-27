const SizeFilter = () => {
  return (
    <div className="flex ml-6 items-center gap-2">
      <span className="mr-3 text-gray-600">سایز</span>
      <div className="relative">
        <select className="rounded border appearance-none border-gray-400 py-1 focus:outline-none focus:border-red-500 text-xs pl-2 pr-8 text-gray-600">
          <option className="py-1">SM</option>
        </select>
        <span className="absolute right-0 top-0 h-full w-10 text-center text-gray-600 pointer-events-none flex items-center justify-center">
          <svg
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            className="w-4 h-4"
            viewBox="0 0 24 24"
          >
            <path d="M6 9l6 6 6-6"></path>
          </svg>
        </span>
      </div>
    </div>
  );
};

export default SizeFilter;
