import ProductSlider from './ProductSlider';

const ProductRelated = ({ product }) => {
  return (
    <div>
      {product?.groupDetail?.map(({ ProductGroup, Name, ID }) => (
        <ProductSlider title={Name} key={ID} productGroup={ProductGroup} />
      ))}
    </div>
  );
};

export default ProductRelated;
