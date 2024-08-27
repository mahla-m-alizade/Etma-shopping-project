import SellerItem from './SellerItem';

const Seller = () => {
  return (
    <>
      <span className="font-bold text-gray-700 dark:text-gray-300">
        فروشندگان
      </span>
      <div className="inline-block min-w-full shadow rounded-lg overflow-hidden mt-4 content-center">
        <SellerItem />
      </div>
    </>
  );
};

export default Seller;
