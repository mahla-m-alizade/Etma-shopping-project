import Image from 'next/image';

const PromotionalGrid = ({ ImagesGridBanner, SlidesNumber, height }) => {
  const newImagesBanner = ImagesGridBanner?.slice(0, SlidesNumber);

  return (
    <div className="py-4 w-full">
      <div
        className={`w-full  ${newImagesBanner?.length >= 4 ? 'grid grid-cols-2 lg:grid-cols-4' : 'grid grid-cols-1 sm:flex'}   justify-center items-center content-center gap-5 md:gap-x-5 md:gap-y-5 `}
      >
        {newImagesBanner?.map((image, index) => {
          return (
            <div
              key={index}
              className={`flex flex-row w-full justify-center ${height ? height : 'h-auto'}`}
            >
              <Image
                src={image?.src}
                width={1000}
                height={1000}
                className="w-full h-auto object-cover object-center rounded-lg"
                alt={`banner - ${index}`}
                unoptimized={
                  typeof image?.src === 'string'
                    ? image?.src.endsWith('.gif')
                    : false
                }
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PromotionalGrid;
