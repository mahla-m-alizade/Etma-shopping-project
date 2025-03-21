import Link from 'next/link';

const NavbarManuItem = ({ title, href, active }) => {
  return (
    <Link
      href={href}
      className={`px-2 text-xs sm:text-sm md:text-base hover:text-white hover:px-2 border-white-100 h-10 flex items-center ${
        active ? 'text-white border-b-2' : 'text-gray-300'
      }`}
    >
      {title}
    </Link>
  );
};

export default NavbarManuItem;
