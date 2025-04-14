import Image from 'next/image';
import Link from 'next/link';

const Brand = () => {
  return (
    <Link href="/" className="cursor-pointer flex items-center">
      <Image
        src="/images/logo/logo.png"
        alt="Logo"
        width={100}
        height={100}
        className="rounded-lg w-14 h-11 sm:w-14 sm:h-12 md:w-full md:h-11"
      />
    </Link>
  );
};

export default Brand;
