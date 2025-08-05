import Image from 'node_modules/next/image';
const TopHeader = () => {
  return (
    <div className="h-auto w-full relative z-40 overflow-hidden">
      <Image
        src={
          'https://dkstatics-public.digikala.com/digikala-adservice-banners/ddf74982d4203d2c0a339165b72783c77cd94c42_1753270483.gif?x-oss-process=image'
        }
        width={3000}
        height={228}
        alt=""
        className="h-[35px] md:h-[60px]  w-full object-cover"
        priority
        unoptimized
      />
    </div>
  );
};

export default TopHeader;
