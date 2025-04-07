import Image from 'next/image';
import { useRouter } from 'next/navigation';
const SearchResultItem = ({ id, name, mainPhoto, handelOpen }) => {
  const router = useRouter();
  return (
    <div
      className="flex w-full align-center justify-start gap-4 cursor-pointer"
      onClick={() => {
        router.push(`/category/product/${id}`);
      }}
    >
      <div className="aspect-h-1 aspect-w-1 w-12 h-10 md:aspect-1 md:h-14 gap-2 ">
        <Image
          src={mainPhoto}
          alt="Front of men&#039;s Basic Tee in black."
          width={120}
          height={120}
          className="h-full w-full object-cover object-center md:h-full md:w-full"
        />
      </div>
      <p className=" max-h-4 mt-2 md:mt-4 text-gray-800">{name}</p>
    </div>
  );
};

export default SearchResultItem;
