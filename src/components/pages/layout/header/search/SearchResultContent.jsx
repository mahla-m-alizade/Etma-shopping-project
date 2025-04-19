import { getProducts } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import SearchResultItem from './SearchResultItem';

const SearchSkeleton = () => {
  return (
    <div className="flex flex-col items-end content-start h-full min-w-full gap-y-2 rounded-md">
      {[...Array(3)].map((_, index) => (
        <div
          key={index}
          className="w-full flex items-center gap-x-2 p-2 rounded-md bg-gray-100 animate-pulse"
        >
          <div className="h-12 w-12 rounded-md bg-gray-200"></div>
          <div className="flex-1">
            <div className="h-4 w-3/4 bg-gray-200 rounded mb-2"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

const SearchResultContent = ({ value, handelOpen }) => {
  console.log('value ===>', value);

  const { value: businessId } = usePersistentState('businessId');
  const { data: productList, loading } = useFetch(getProducts, {
    // search: value, //TODO: WE DONT NEED THAT
    businessId
    // pageIndex: 1,//TODO: WE DONT NEED THAT
    // pageCount: 10//TODO: WE DONT NEED THAT
  });

  console.log('productList =======>', productList);

  const resultSearch = value
    ? productList?.filter((item) =>
        item?.name?.toLowerCase().includes(value.toLowerCase())
      )
    : productList;

  console.log('resultSearch ========>', resultSearch);

  if (loading || !productList) {
    return <SearchSkeleton />;
  }


  return resultSearch?.length > 0 ? (
    <div className="flex flex-col items-end content-start h-full min-w-full gap-y-6 py-6 rounded-md">
      {resultSearch?.map(({ id, name, mainPhoto }) => (
        <SearchResultItem
          key={id}
          name={name}
          mainPhoto={mainPhoto}
          id={id}
          handelOpen={handelOpen}
        />
      ))}
    </div>
  ) : (
    <div className="flex flex-col items-center content-start h-full min-w-full gap-y-2 rounded-md">
      <p className="text-gray-500 text-sm">محصولی یافت نشد</p>
    </div>
  );
};

export default SearchResultContent;
