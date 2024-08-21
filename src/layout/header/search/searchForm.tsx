const searchForm = ({ handleOpen }) => {
  return (
    <form className="w-full bg-red-400">
      <div className="relative">
        <div className="flex absolute inset-y-0 left-0 items-center pl-3 pointer-events-none">
          <svg
            className="w-5 h-5 text-gray-500 dark:text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </div>
        <input
          type="search"
          id="default-search"
          className="p-3 pl-7 lg:pl-10 px-20 w-full text-xs text-gray-900 bg-gray-50 lg:text-base"
          placeholder=""
          required
        />
        <button
          type="submit"
          className="text-white absolute right-0.5 bottom-0.5 bg-cyan-800 focus:ring-4 focus:outline-nonefont-medium px-1.5 py-2.5 text-xs lg:text-base"
          onClick={handleOpen}
        >
          جستجو
        </button>
      </div>
      <label
        htmlFor="default-search"
        className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-gray-300"
      >
        Search
      </label>
    </form>
  );
};

export default searchForm;
