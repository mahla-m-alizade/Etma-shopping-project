import { getProducts } from '@/api/apis';
import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import SearchResultItem from './SearchResultItem';

const SearchResultContent = ({ value, handelOpen }) => {
  console.log({ value });
  const { value: businessId } = usePersistentState('businessId');
  const { data: productList, loading } = useFetch(getProducts, {
    search: value,
    businessId
  });

  return (
    <div className="flex flex-col items-end content-start h-full min-w-full gap-y-2 rounded-md">
      {productList?.map(({ id, name, mainPhoto }) => (
        <SearchResultItem
          key={id}
          name={name}
          mainPhoto={mainPhoto}
          id={id}
          handelOpen={handelOpen}
        />
      ))}
    </div>
  );
};

export default SearchResultContent;
