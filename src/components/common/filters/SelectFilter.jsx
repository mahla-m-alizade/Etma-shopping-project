const SelectFilter = ({ title, items, handleItems, className }) => {
  return (
    <div className={`flex items-center gap-y-4 mt-2 ${className}`}>
      <span className="text-gray-600 font-medium text-sm">{title}</span>
      <div className={`relative w-full ${className}`}>
        <select
          className={`rounded border appearance-none border-gray-200 py-1 focus:outline-none focus:border-primary pl-2 pr-8 font-medium text-sm text-gray-600 w-full ${className}`}
          onChange={(e) => {
            const clickedItemIndex = e.target.value; // Removed TypeScript-specific casting
            handleItems({ title, id: +clickedItemIndex });
          }}
        >
          {[{ ID: 0, Name: 'همه' }, ...items].map(({ ID, Name }) => (
            <option className="py-1" value={ID} key={ID}>
              {Name}
            </option>
          ))}
        </select>
        <span className="absolute right-0 top-0 h-full w-10 text-center text-gray-600 pointer-events-none flex items-center justify-center">
          <svg
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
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

export default SelectFilter;
