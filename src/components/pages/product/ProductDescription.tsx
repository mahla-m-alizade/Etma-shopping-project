const ProductDescription = ({ title, description }: any) => {
  return (
    <div>
      <span className="font-semibold text-base md:font-bold md:text-sm text-gray-700">
        توضیحات محصول
      </span>
      ;<p className="text-gray-700 mt-2">{description}</p>
    </div>
  );
};

export default ProductDescription;
