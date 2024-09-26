import { Key } from 'react';
import SellerItem from './SellerItem';

const Seller = ({ sellers }: any) => {
  return (
    <div className="w-12/12 py-4 overflow-x-auto mt-2">
      <span className="font-bold text-gray-700 dark:text-gray-300">
        فروشندگان
      </span>
      <div className="inline-block min-w-full shadow rounded-lg overflow-hidden mt-4 content-center">
        {sellers?.map((seller: any, index: Key | null | undefined) => (
          <SellerItem seller={seller} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Seller;
