import Image from 'next/image';
import Link from 'next/link';

const Brand = () => {
  return (
<<<<<<< HEAD
    <Link href="/" className="cursor-pointer flex items-center gap-2 w-full">
=======
    <Link
      href="/"
      className="lg:flex hidden cursor-pointer  items-center gap-2 w-full"
    >
>>>>>>> cc2f1a1 (first commit-first branch)
      <div>
        <Image
          src="/images/logo/logo.png"
          alt="Logo"
          width={100}
          height={100}
          className="rounded-lg w-14 h-11 sm:w-14 sm:h-12 md:w-full md:h-11"
        />
      </div>
      <div>
        <p className="text-primary text-xl font-bold hidden sm:block w-full">
          فروشگاه اتما
        </p>
      </div>
    </Link>
  );
};

export default Brand;
