import Image from 'next/image';

const SearchResultItem = () => {
  return (
    <div className="flex w-full align-center justify-start gap-4 py-2">
      <div className="aspect-h-1 aspect-w-1 w-12 overflow-hidden rounded-md bg-gray-200 h-10 md:aspect-1 group-hover:opacity-75 md:h-14 gap-2">
        <Image
          src="/images/product-image.jpg"
          alt="Front of men&#039;s Basic Tee in black."
          width={120}
          height={120}
          className="h-full w-full object-cover object-center md:h-full md:w-full"
        />
      </div>
      <p className="max-h-4 mt-2 md:mt-4">تیشرت </p>
    </div>
  );
};

export default SearchResultItem;
