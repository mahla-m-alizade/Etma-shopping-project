import ProductSlider from './ProductSlider';

const ProductRelated = ({ product }: any) => {
  return (
    <div>
      {product?.groupDetail?.map(({ ProductGroup, Name, ID }: any) => (
        <ProductSlider title={Name} key={ID} productGroup={ProductGroup} />
      ))}
    </div>
  );
};

export default ProductRelated;
