import Image from 'next/image';
import { Button } from '@material-tailwind/react';
import { FiChevronLeft } from 'react-icons/fi';
const Banner = ({ bannerData }) => {
  return (
    <div
      className={` ${bannerData?.length ? ' py-4 ' : 'h-0 py-0 w-0'} flex flex-wrap flex-row lg:flex-row gap-4 justify-center w-full px-5 lg:px-0 lg:w-full m-auto items-center `}
    >
      {bannerData?.map((banner, index) => {
        return (
          <div
            key={banner.id}
            className="relative  aspect-[3/2] w-[calc(50%-8px)]  lg:w-[calc(25%-12px)]  "
          >
            <Button
              onClick={() => router.push(`/category/${banner.id}`)}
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

export default Banner;
