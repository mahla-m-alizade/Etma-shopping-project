import Image from 'next/image';

const ProductGalleries = ({ main }) => {
  return (
    <div className="w-full md:w-3/12 flex flex-col justify-center h-auto text-center">
      <div className="aspect-square w-6/12 md:w-9/12 text-center rounded-lg">
        <Image
          src={main}
          width={80}
          height={80}
          className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
          alt=""
        />
      </div>
      <div className="flex flex-row min-h-10 w-8/12 text-center">
        <div className="w-3/12 md:w-full md:h-16">
          <Image
            src={main}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
            alt=""
          />
          1
        </div>
        <div className="w-3/12 md:w-full md:h-16">
          <Image
            src={main}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
            alt=""
          />
        </div>
        <div className="w-3/12 md:w-full md:h-16">
          <Image
            src={main}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
            alt=""
          />
        </div>
        <div className="w-3/12 md:w-full md:h-16">
          <Image
            src={main}
            width={100}
            height={100}
            className="h-full w-full object-cover object-center group-hover:opacity-75 rounded-lg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default ProductGalleries;
