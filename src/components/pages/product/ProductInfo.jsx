import ProductStatus from './ProductStatus';

const ProductInfo = ({ name, id, isAvailable }) => {
  return (
    <div className="gap-4  sm:justify-start text-base">
      <h1 className=" text-gray-800 text-right sm:text-center text-sm md:text-base md:text-right">
        {name}
      </h1>
      <hr className="mt-4" />
      <div className="w-10/12  lg:w-8/12 flex flex-row  text-sm  justify-between mt-4 text-center md:text-right ">
        <div className="flex  flex-row  justify-center md:justify-start gap-2 text-xs">
          <p className="text-sm  text-gray-600">کد محصول :</p>
          <p className="text-sm text-gray-600">{id}</p>
        </div>
        <ProductStatus isAvailable={isAvailable} />
      </div>
    </div>
  );
};

export default ProductInfo;
