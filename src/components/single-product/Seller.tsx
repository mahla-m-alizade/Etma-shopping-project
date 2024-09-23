import SellerItem from './SellerItem';

const Seller = ({ sellers }) => {
  return (
    <>
      <span className="font-bold text-gray-700 dark:text-gray-300">
        فروشندگان
      </span>
      <div className="inline-block min-w-full shadow rounded-lg overflow-hidden mt-4 content-center">
        {sellers?.map((seller: any) => <SellerItem seller={seller} />)}
      </div>
    </>
  );
};

export default Seller;
