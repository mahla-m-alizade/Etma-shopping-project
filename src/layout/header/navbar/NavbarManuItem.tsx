import Link from 'next/link';

const NavbarManuItem = ({ title, href, active }) => {
  return (
    <li>
      <Link
        href={href}
        className={`block py-1 px-2 text-sm lg:text-md hover:text-white hover:px-2 border-white-100 dark:border-gray-700 ${
          active ? 'text-white border-b-2 pb-1' : 'text-gray-400'
        }`}
      >
        {title}
      </Link>
    </li>
  );
};

export default NavbarManuItem;
