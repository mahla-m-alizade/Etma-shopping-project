import Image from 'next/image';

const ProductGalleries = () => {
  return (
    <div className="aspect-square w-9/12 lg:w-full lg:h-72 rounded-lg">
      <Image
        src="/images/product-image.jpg"
        width={100}
        height={100}
        className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
        alt=""
      />
    </div>
  );
};

export default ProductGalleries;
