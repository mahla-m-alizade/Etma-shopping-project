const ProductInfo = ({ name, id }) => {
  return (
    <div className="gap-4 sm:justify-start text-base">
      <h1 className=" text-gray-800 text-center text-base md:text-1xl md:text-right">
        {name}
      </h1>
      <p className="text-gray-600 sm:justify-start text-center md:text-right mt-4 text-sm">
        کد محصول:
        {id}
      </p>
    </div>
  );
};

export default ProductInfo;
