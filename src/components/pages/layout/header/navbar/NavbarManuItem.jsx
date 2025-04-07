import Link from 'next/link';

const NavbarManuItem = ({ title, href, active }) => {
  return (
    <Link
      href={href}
      className={`text-xs lg:text-base hover:text-white   h-10 flex items-center ${
        active ? 'text-white border-b-2' : 'text-gray-300'
      }`}
    >
      {title}
    </Link>
  );
};

export default NavbarManuItem;
