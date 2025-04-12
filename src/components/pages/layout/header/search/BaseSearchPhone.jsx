import InputTypeBase from '@/components/base/input/InputTypeBase';
import SearchResultContent from './SearchResultContent';
import { FaArrowRight } from 'react-icons/fa6';
import { useState } from 'react';

export const BaseSearchPhone = ({ closeDrawer }) => {
  const [searchValue, setSearchValue] = useState('');

  console.log('searchValue ===>', searchValue);

  return (
    <div className="relative h-screen flex flex-col">
      <div className="flex justify-center relative bg-white w-full p-4">
        <InputTypeBase
          type="text"
          id="default-search"
          value={searchValue}
          onChange={(value) => setSearchValue(value)}
          className="p-3 pr-12 w-full text-sm placeholder-gray-400 text-gray-600 bg-gray-100 font-medium lg:text-base rounded-2xl border-0 focus:ring-0"
          placeholder="جستجو"
          autoComplete="off"
          title="لطفا عبارت موردنظر خود را تایپ کنید"
        />
        <button
          onClick={closeDrawer}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 my-1 bg-transparent"
        >
          <FaArrowRight
            className="text-gray-400 hover:text-gray-600"
            size={20}
          />
        </button>
      </div>

      <div className="flex-1 h-full overflow-y-scroll px-4">
        <SearchResultContent value={searchValue} />
      </div>
    </div>
  );
};
