import SearchResultItem from './SearchResultItem';
import NavbarCardItem from './SearchResultItem';

const SearchResultContent = ({ isDrawer }) => {
  return (
    isDrawer && (
      <div
        className={`flex flex-col items-end content-start h-full min-w-full gap-y-2  ${
          isDrawer ? 'text-gray-200' : 'text-black'
        }`}
      >
          <SearchResultItem />
          <SearchResultItem />
      </div>
    )
  );
};

export default SearchResultContent;
