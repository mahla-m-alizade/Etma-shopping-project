import Image from 'next/image';

const ProductGalleries = ({ main }: any) => {
  return (
    <div className="w-full lg:w-3/12 flex justify-center">
      <div className="aspect-square w-9/12 lg:w-full lg:h-72 rounded-lg">
        <Image
          src={main}
          width={100}
          height={100}
          className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
          alt=""
        />
      </div>
    </div>
  );
};

export default ProductGalleries;
