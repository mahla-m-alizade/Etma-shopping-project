const ProductStatus = ({ isAvailable }) => {
  return (
    <div className="flex justify-center md:justify-start gap-2">
      <p className=" font-medium text-[12px]  sm:text-sm text-center md:text-right text-gray-600">
        وضعیت :
      </p>
      <p
        className={` text-[12px]  sm:text-sm font-semibold text-center md:text-right ${isAvailable ? 'text-green-600' : 'text-red-600'}`}
      >
        {isAvailable ? 'موجود' : 'ناموجود'}
      </p>
    </div>
  );
};

export default ProductStatus;
