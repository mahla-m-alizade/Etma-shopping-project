// components/layout/SearchBar.jsx
import { HiMagnifyingGlass } from 'react-icons/hi2';
import InputTypeBase from '@/components/base/input/InputTypeBase';

export default function SearchBar({
  open,
  setOpen,
  searchValue,
  setSearchValue
}) {
  if (open) return null;

  return (
    <div className="w-3/12 ml-auto flex align-middle">
      <div
        className="w-full flex items-center flex-1 border-1 border-gray-500"
        onClick={() => setOpen(true)}
      >
        <InputTypeBase
          type="text"
          value={searchValue}
          onChange={setSearchValue}
          id="default-search"
          className="w-full text-xs block h-full border-0 py-0 pl-8 pr-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm"
          placeholder="جستجوی صفحه مورد نظر..."
          autoComplete="off"
        />
        <HiMagnifyingGlass className="pointer-events-none inset-y-0 left-0 h-full w-5 text-gray-500" />
      </div>
    </div>
  );
}
