import { useEffect } from 'react';

const SelectFilter = ({ title, items, handleItems }: any) => {
  useEffect(() => {
    handleItems({ title, id: items[0].ID });
  }, []);
  return (
    <div className="flex items-center gap-1 flex-col">
      <span className="mr-3 text-gray-600 font-medium text-sm">{title}</span>
      <div className="relative">
        <select
          className="rounded border appearance-none border-gray-400 py-1 focus:outline-none focus:border-red-500 pl-2 pr-8 font-medium text-sm text-gray-600"
          onClick={(e) => {
            const clickedItemIndex = e.target.value;
            handleItems({ title, id: +clickedItemIndex });
          }}
        >
          {items.map(({ ID, Name }: any) => (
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
