import { Key } from 'react';
import ToggleFilter from '../filters/ToggleFilter';
import SellerItem from './SellerItem';

const Seller = ({ sellers, hasFilterSeller, handleFilterSeller }: any) => {
  return (
    <div className="w-12/12 py-4 overflow-x-auto mt-2 min-h-4">
      <div className="flex row gap-4">
        <div className="w-auto inline align-middle h-min">
          <span className="font-bold text-gray-700 dark:text-gray-300">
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
      <div className="inline-block min-w-full shadow rounded-lg overflow-hidden mt-4 content-center">
        {sellers?.map((seller: any, index: Key | null | undefined) => (
          <SellerItem seller={seller} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Seller;
