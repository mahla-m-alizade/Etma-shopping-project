import { useMediaQueryWrapper } from '@/hooks/useBreakpoints';
import { Key, useState } from 'react';
import ToggleFilter from '../../filters/ToggleFilter';
import SellersItem from './SellersItem';

const Sellers = ({ sellers, hasFilterSeller, handleFilterSeller }: any) => {
  const isMobile = useMediaQueryWrapper();
  const [showAll, setShowAll] = useState(!isMobile);

  const sellersItems = showAll ? sellers : sellers?.slice(0, 1);
  return (
    sellers?.length && (
      <div className="w-12/12 py-4 mt-2 min-h-4">
        <div className="flex row gap-4">
          <div className="w-auto inline align-middle h-min">
            <span className="font-semibold text-base md:text-base md:font-bold text-gray-700 dark:text-gray-300">
              فروشندگان
            </span>
          </div>
          <div className="w-auto h-min">
            <ToggleFilter
              title="اعمال فیلتر"
              value={hasFilterSeller}
              handleCheck={handleFilterSeller}
            />
          </div>
        </div>
        <div className="inline-block min-w-full shadow rounded-lg mt-4 content-center overflow-x-auto">
          {sellersItems?.map((seller: any, index: Key | null | undefined) => (
            <SellersItem seller={seller} key={index} index={index} />
          ))}
        </div>
        {isMobile && sellers?.length > 1 && (
          <div>
            <button
              className="bg-blue-500 text-white py-2 px-4 w-full text-sm font-medium rounded-lg"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'نمایش فروشنده برتر' : 'نمایش تمام فروشندگان'}
            </button>
          </div>
        )}
      </div>
    )
  );
};

export default Sellers;
