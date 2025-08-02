import useFetch from '@/hooks/useFetch';
import { usePersistentState } from '@/hooks/usePersistentState';
import { getCategories } from '@/api/apis';
import Image from 'next/image';
import { Button } from '@material-tailwind/react';
import { FiChevronLeft } from 'react-icons/fi';
import { useRouter } from 'next/navigation';
const AdvertisementBanner = () => {
  const router = useRouter();
  const { value: businessId } = usePersistentState('businessId');
  const { data: categoryList } = useFetch(getCategories, {
    businessId
  });

  const bannerData = categoryList
    ?.filter((cat) => cat.step === 3 && cat.parentId === 23)
    .slice(0, 4);

  return (
    <div
      className={` ${!!bannerData?.length ? ' py-8 ' : 'h-0 py-0 w-0'} flex flex-wrap flex-row lg:flex-row gap-4 lg:gap-1 justify-center w-11/12 lg:w-full m-auto items-center `}
    >
      {bannerData?.map((banner, index) => {
        return (
          <div
            key={banner.id}
            className="relative  aspect-[3/2] w-[calc(50%-16px)] lg:w-[calc(25%-6px)] "
          >
            <Button
              onClick={() => router.push('/category/banner.id')}
              variant="text"
              className="m-0 p-0"
            >
              <Image
                src={banner.iconLink}
                alt={''}
                width={1000}
                height={1000}
                className=" aspect-[3/2] opacity-70 object-cover object-center rounded-xl "
              />
              <div
                className="absolute top-2/4  right-4 lg:right-0 bg-slate-100 bg-opacity-60 justify-center p-1 md:p-4
              rounded-2xl lg:rounded-none lg:rounded-bl-2xl lg:rounded-tl-2xl"
              >
                <p className="pb-0.5 md:pb-1 text-sm">{banner.title}</p>
                <span className="text-base md:text-md flex  justify-center items-center whitespace-nowrap text-secondary">
                  خرید
                  <FiChevronLeft />
                </span>
              </div>
            </Button>
          </div>
        );
      })}
    </div>
  );
};

export default AdvertisementBanner;
