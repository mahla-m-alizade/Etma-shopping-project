import SearchResultItem from './SearchResultItem';

const SearchResultContent = ({ isDrawer }:any) => {
  return (
      <div
        className={`flex flex-col items-end content-start h-full min-w-full gap-y-2  ${
          isDrawer ? 'text-gray-200' : 'text-black'
        }`}
      >
          <SearchResultItem />
          <SearchResultItem />
          <SearchResultItem />
          <SearchResultItem />
          <SearchResultItem />
          <SearchResultItem />
      </div>
  );
};

export default SearchResultContent;
