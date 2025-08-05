import Image from 'next/image';

const PromotionalGrid = ({ ImagesGridBanner, SlidesNumber, height }) => {
  const newImagesBanner = ImagesGridBanner?.slice(0, SlidesNumber);

  return (
    <div className="px-5 lg:px-0 w-full">
      <div
        className={`  grid grid-cols-1 lg:grid-cols-2  justify-center items-center content-center gap-4 `}
      >
        {newImagesBanner?.map((image, index) => {
          return (
            <div
              key={index}
              className="w-full aspect-[2.5] object-cover object-center rounded-2xl"
              className={`flex flex-row w-full justify-center ${height ? height : ' aspect-[2.5] '}`}
            >
              <Image
                src={image?.src}
                width={500}
                height={1500}
                className="w-full aspect-[2.5] object-cover object-center rounded-2xl"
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
