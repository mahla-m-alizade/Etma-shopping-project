import BoxLoader from '@/components/base/loaders/BoxLoader';
import { useState } from 'react';
import ToggleFilter from '../../base/filters/ToggleFilter';
import SellersItem from './SellersItem';


const Sellers = ({
  main,
  sellers,
  hasFilterSeller,
  handleFilterSeller,
  loading
}) => {
  const [showAll, setShowAll] = useState();
  const sellersItems = showAll ? sellers : sellers?.slice(0, 1);
  // const sellersItems = showAll ? sellers ?? [] : sellers?.slice(0, 1) ?? [];




  return (
    sellers?.length > 0 && (
      <div className="w-12/12 py-4  min-h-4">
        <div className="flex flex-row gap-4">
          {loading ? (
            <BoxLoader size="text" />
          ) : (
            <>
              <div className="w-auto inline align-middle h-min ">
                <span className="font-semibold text-sm md:text-base md:font-bold text-gray-700 dark:text-gray-300">
                  فروشندگان
                </span>
              </div>
              <div className="text-xs lg:text-sm w-auto h-min">
                <ToggleFilter
                  title="اعمال فیلتر"
                  value={hasFilterSeller}
                  handleCheck={handleFilterSeller}
                />
              </div>
            </>
          )}
        </div>
        <div className="inline-block min-w-full shadow-lg rounded-lg mt-4 content-center overflow-x-auto">
          {
            sellersItems?.map((seller, index) => (
              <SellersItem
                main={main}
                seller={seller}
                key={index}
                index={index}
              />
            ))
          }

        </div>
        {sellers?.length > 1 && (
          <div className='flex justify-center items-center mt-3'>
            <button
              className="bg-blue-500 hover:bg-green-500 text-white py-2 px-4 w-full sm:w-64 text-sm font-medium rounded-lg"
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

