import Image from 'next/image';
import Link from 'next/link';

const Brand = () => {
  return (
    <Link href="/" className="cursor-pointer">
        <Image
          src="/images/logo/logo.png"
          alt="Logo"
          width={50}
          height={50}
          className="rounded-lg"
        />
    </Link>
  );
};

export default Brand;
