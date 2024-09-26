const ProductInfo = ({ name, id }: any) => {
  return (
    <div className="gap-4 text-base">
      <h1 className="text-xl lg:text-1xl text-gray-800 text-center lg:text-right">
        {name}
      </h1>
      <p className="text-gray-600 text-center lg:text-right mt-1 text-sm">
        کد محصول:
        {id}
      </p>
    </div>
  );
};

export default ProductInfo;
