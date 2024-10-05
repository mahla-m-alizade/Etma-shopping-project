const ProductInfo = ({ name, id }: any) => {
  return (
    <div className="gap-4 text-base">
      <h1 className=" text-gray-800 text-center text-base md:text-1xl md:text-right">
        {name}
      </h1>
      <p className="text-gray-600 text-center md:text-right mt-1 text-sm">
        کد محصول:
        {id}
      </p>
    </div>
  );
};

export default ProductInfo;
