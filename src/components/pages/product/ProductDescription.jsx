const ProductDescription = ({ title, description }) => {
  return (
    <div className="flex justify-start mt-6 ">
      <p className="text-gray-700 mt-2">{description}</p>
    </div>
  );
};

export default ProductDescription;
