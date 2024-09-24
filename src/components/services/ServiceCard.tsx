import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';

interface ServiceCardProps {
  backGround: string;
  title: string;
  imgSrc: string;
  navigateTo: string;
}

const ServiceCard: FC<ServiceCardProps> = ({
  title,
  backGround,
  imgSrc,
  navigateTo,
}) => {
  return (
    <div
      className={`relative group gap-x-3 w-32 h-32 content-center lg:h-36 lg:w-36 flex flex-col rounded-xl bg-clip-border shadow-card ${backGround}  duration-300 group-hover:opacity-[0.9]lg:py-2`}
    >
      <Link href={navigateTo} className="h-full flex flex-col justify-center">
        <div className="lg:relative lg:h-16">
          <div
            className={`flex justify-center align-center h-14 lg:h-14 w-full text-white rounded-xl justify-items-center align-middle`}
          >
            <Image
              src={imgSrc}
              width={50}
              height={50}
              alt=""
              className="rounded-lg"
            />
          </div>
        </div>
        <div className="w-full mt-2 lg:mb-2">
          <p className="inline-block text-center w-full text-sm lg:text-xl font-sans font-semibold leading-snug tracking-normal antialiased">
            {title}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default ServiceCard;
