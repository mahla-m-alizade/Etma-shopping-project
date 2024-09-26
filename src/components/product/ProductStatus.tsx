const ProductStatus = ({ isAvailable }: any) => {
  return (
    <div className="flex gap-2">
      <p className="text-center lg:text-right text-gray-600">وضعیت:</p>
      <p className="text-green-600 text-center lg:text-right">
        {isAvailable ? 'موجود' : 'ناموجود'}
      </p>
    </div>
  );
};

export default ProductStatus;
