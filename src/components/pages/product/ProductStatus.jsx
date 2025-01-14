import BoxLoader from '@/components/base/loaders/BoxLoader';

const ProductStatus = ({ isAvailable, loading }) => {
  return (
    <div className="flex justify-center md:justify-start gap-2">
      {loading ? (
        <BoxLoader width="list" variant="text" />
      ) : (
        <>
          <p className="text-sm text-center md:text-right text-gray-600">
            {' '}
            وضعیت :{' '}
          </p>
          <p
            className={` text-sm text-center md:text-right ${isAvailable ? 'text-green-600' : 'text-red-600'}`}
          >
            {isAvailable ? 'موجود' : 'ناموجود'}
          </p>
        </>
      )}
    </div>
  );
};

export default ProductStatus;
