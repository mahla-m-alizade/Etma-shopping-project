import { devProductIdCreator } from '@/api/utils/config';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
const SearchResultItem = ({ id, name, mainPhoto, handelOpen }) => {
  const pathname = usePathname();
  const router = useRouter();

  const handlerRouter = () => {
    if (pathname.includes('/dashboard')) {
      router.push(`/dashboard/products/${devProductIdCreator(id)}`);
    } else {
      router.push(`/category/product/${devProductIdCreator(id)}`);
    }
    if (handelOpen) handelOpen();
  };

  return (
    <div
      className="flex w-full align-center items-center justify-start cursor-pointer gap-x-2 py-2"
      onClick={handlerRouter}
    >
      <div className="aspect-h-1 aspect-w-1 w-14 h-14 md:aspect-1 md:h-14 ">
        <Image
          src={mainPhoto}
          alt="Front of men&#039;s Basic Tee in black."
          width={120}
          height={120}
          className="h-full w-full object-cover object-center md:h-full md:w-full"
        />
      </div>
      <p className="text-sm  m-2 text-gray-800">{name}</p>
    </div>
  );
};

export default SearchResultItem;
