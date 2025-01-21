import ProductSlider from './ProductSlider';

const ProductRelatedDesktop = ({ product }) => {

  return (
    <div className='hidden sm:block'>
      {product?.groupDetail?.map(({ ProductGroup, Name, ID }) => (
        <ProductSlider title={Name} key={ID} productGroup={ProductGroup} />
      ))}
    </div>
  );
};

export default ProductRelatedDesktop;
