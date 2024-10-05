import Link from 'next/link';

const Brand = () => {
  return (
    <Link href="/" className="cursor-pointer">
      <p className="text-white text-center text-sm md:text-2xl">لوگو</p>
    </Link>
  );
};

export default Brand;
