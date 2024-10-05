const ProductStatus = ({ isAvailable }: any) => {
  return (
    <div className="flex justify-center md:justify-start gap-2">
      <p className="text-center md:text-right text-gray-600">وضعیت:</p>
      <p className="text-green-600 text-center md:text-right">
        {isAvailable ? 'موجود' : 'ناموجود'}
      </p>
    </div>
  );
};

export default ProductStatus;
