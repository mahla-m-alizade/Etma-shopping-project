const ProductReview = ({ memo }) => {
  return (
    <div className="min-h-64">
      <p className="text-gray-600 dark:text-gray-300 text-xs md:text-sm  text-right mt-2">
        {memo}
      </p>
    </div>
  );
};

export default ProductReview;
