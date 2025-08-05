import ProductStatus from './ProductStatus';

const ProductInfo = ({ name, id, isAvailable }) => {
  return (
    <div className="gap-4  sm:justify-start text-base">
      <h1 className="font-medium leading-loose text-gray-700 text-right sm:text-center text-sm md:text-base md:text-right">
        {name}
      </h1>
      <hr className="mt-4" />
      <div className="w-12/12  sm:w-8/12 flex flex-row  text-xs md:text-sm justify-between mt-4 text-right md:text-right ">
        <div className="flex flex-row  justify-center items-center  md:justify-start gap-2 text-xs">
          <p className=" text-[12px] md:text-sm font-medium  text-gray-600">
            کد محصول :
          </p>
          <p className=" text-[12px]  md:text-sm font-medium text-gray-600">
            {id}
          </p>
        </div>
        <ProductStatus isAvailable={isAvailable} />
      </div>
    </div>
  );
};

export default ProductInfo;
